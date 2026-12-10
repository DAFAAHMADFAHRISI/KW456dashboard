import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  ActivityStatus,
  SupabaseProfile,
  TeamProgressItem,
  TeamUploadRecord,
} from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() ?? '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

function requireClient(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      'Supabase belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di .env.local.'
    );
  }
  return supabase;
}

export async function signInWithEmail(email: string, password: string) {
  const client = requireClient();
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const client = requireClient();
  const { error } = await client.auth.signOut();
  if (error) throw error;
}

export async function getCurrentUserProfile(): Promise<SupabaseProfile | null> {
  const client = requireClient();
  const {
    data: { user },
    error: authError,
  } = await client.auth.getUser();
  if (authError) throw authError;
  if (!user) return null;

  const { data, error } = await client
    .from('profiles')
    .select('id, full_name, role, team_id, created_at')
    .eq('id', user.id)
    .maybeSingle();

  if (error) throw error;
  return data as SupabaseProfile | null;
}

interface DbTeamRow {
  id: string;
  team_number: string;
  name: string;
  lead: string;
  members_count: number;
  members: string[];
  total_tasks: number;
  accent_color: TeamProgressItem['accentColor'];
}

export async function fetchTeams(): Promise<TeamProgressItem[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('teams')
    .select('id, team_number, name, lead, members_count, members, total_tasks, accent_color')
    .order('id', { ascending: true });

  if (error) throw error;

  return ((data ?? []) as DbTeamRow[]).map((row) => ({
    id: row.id,
    teamNumber: row.team_number,
    name: row.name,
    lead: row.lead,
    membersCount: row.members_count,
    members: row.members ?? [],
    uploadedCount: 0,
    completedTasks: 0,
    totalTasks: row.total_tasks,
    progress: 0,
    status: 'Belum Ada Info',
    accentColor: row.accent_color,
  }));
}

/**
 * Mengambil daftar upload tim.
 * RLS otomatis memfilter:
 * - role 'admin' -> semua data Tim 1, 2, 3, 4
 * - role 'tim_1'..'tim_4' -> hanya data milik team_id masing-masing
 */
export async function fetchTeamUploads(): Promise<TeamUploadRecord[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('team_uploads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;

  const records = (data ?? []) as TeamUploadRecord[];
  const paths = records
    .map((r) => r.file_path)
    .filter((p): p is string => Boolean(p));

  if (paths.length === 0) return records;

  const { data: signedList } = await client.storage
    .from('team-files')
    .createSignedUrls(paths, 60 * 60);

  if (!signedList) return records;

  const signedMap = new Map<string, string>();
  for (const entry of signedList) {
    if (entry.path && entry.signedUrl) {
      signedMap.set(entry.path, entry.signedUrl);
    }
  }

  return records.map((r) =>
    r.file_path && signedMap.has(r.file_path)
      ? { ...r, file_url: signedMap.get(r.file_path) ?? r.file_url }
      : r
  );
}

export interface CreateTeamUploadInput {
  teamId: string;
  title: string;
  description?: string;
  category?: string;
  periodDate?: string;
  status?: ActivityStatus;
  file?: File;
}

export async function createTeamUpload(
  input: CreateTeamUploadInput
): Promise<TeamUploadRecord> {
  const client = requireClient();
  const {
    data: { user },
    error: authError,
  } = await client.auth.getUser();
  if (authError) throw authError;
  if (!user) throw new Error('User belum login.');

  let filePath: string | null = null;
  let fileUrl: string | null = null;

  if (input.file) {
    const safeName = input.file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    filePath = `${input.teamId}/${Date.now()}-${safeName}`;
    const { error: uploadError } = await client.storage
      .from('team-files')
      .upload(filePath, input.file, { upsert: false });

    if (uploadError) throw uploadError;

    const { data: signed } = await client.storage
      .from('team-files')
      .createSignedUrl(filePath, 60 * 60);
    fileUrl = signed?.signedUrl ?? null;
  }

  const { data, error } = await client
    .from('team_uploads')
    .insert({
      team_id: input.teamId,
      uploaded_by: user.id,
      title: input.title,
      description: input.description ?? null,
      category: input.category ?? null,
      period_date: input.periodDate ?? null,
      file_path: filePath,
      file_url: fileUrl,
      status: input.status ?? 'Proses',
    })
    .select()
    .single();

  if (error) throw error;
  return data as TeamUploadRecord;
}

export async function updateTeamUpload(
  id: string,
  input: CreateTeamUploadInput
): Promise<TeamUploadRecord> {
  const client = requireClient();

  const updatePayload: Record<string, unknown> = {
    team_id: input.teamId,
    title: input.title,
    description: input.description ?? null,
    category: input.category ?? null,
    period_date: input.periodDate ?? null,
    status: input.status ?? 'Proses',
  };

  if (input.file) {
    const safeName = input.file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filePath = `${input.teamId}/${Date.now()}-${safeName}`;
    const { error: uploadError } = await client.storage
      .from('team-files')
      .upload(filePath, input.file, { upsert: false });

    if (uploadError) throw uploadError;

    const { data: signed } = await client.storage
      .from('team-files')
      .createSignedUrl(filePath, 60 * 60);

    updatePayload.file_path = filePath;
    updatePayload.file_url = signed?.signedUrl ?? null;
  }

  const { data, error } = await client
    .from('team_uploads')
    .update(updatePayload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as TeamUploadRecord;
}

export async function updateTeamUploadStatus(
  id: string,
  status: ActivityStatus
): Promise<void> {
  const client = requireClient();
  const { error } = await client
    .from('team_uploads')
    .update({ status })
    .eq('id', id);

  if (error) throw error;
}

export async function deleteTeamUpload(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('team_uploads').delete().eq('id', id);

  if (error) throw error;
}
