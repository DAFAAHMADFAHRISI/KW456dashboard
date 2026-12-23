import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  ActivityStatus,
  AttachmentItem,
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

function collectRecordPaths(record: TeamUploadRecord): string[] {
  const list = Array.isArray(record.file_paths) ? [...record.file_paths] : [];
  if (record.file_path && !list.includes(record.file_path)) {
    list.unshift(record.file_path);
  }
  return list.filter(Boolean);
}

async function uploadFilesToStorage(
  client: SupabaseClient,
  teamId: string,
  files: File[]
): Promise<{ path: string; url: string | null }[]> {
  const uploaded: { path: string; url: string | null }[] = [];
  const baseTs = Date.now();

  for (let i = 0; i < files.length; i += 1) {
    const file = files[i];
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filePath = `${teamId}/${baseTs}-${i}-${safeName}`;
    const { error: uploadError } = await client.storage
      .from('team-files')
      .upload(filePath, file, { upsert: false });

    if (uploadError) throw uploadError;

    const { data: signed } = await client.storage
      .from('team-files')
      .createSignedUrl(filePath, 60 * 60);

    uploaded.push({ path: filePath, url: signed?.signedUrl ?? null });
  }

  return uploaded;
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
  const allPaths = Array.from(
    new Set(records.flatMap((record) => collectRecordPaths(record)))
  );

  if (allPaths.length === 0) return records;

  const { data: signedList } = await client.storage
    .from('team-files')
    .createSignedUrls(allPaths, 60 * 60);

  const signedMap = new Map<string, string>();
  if (signedList) {
    for (const entry of signedList) {
      if (entry.path && entry.signedUrl) {
        signedMap.set(entry.path, entry.signedUrl);
      }
    }
  }

  return records.map((record) => {
    const paths = collectRecordPaths(record);
    const attachments: AttachmentItem[] = paths
      .map((path) => ({
        path,
        url: signedMap.get(path) ?? (path === record.file_path ? record.file_url ?? '' : ''),
      }))
      .filter((att) => Boolean(att.url));

    return {
      ...record,
      file_paths: paths,
      file_url: attachments[0]?.url ?? record.file_url,
      attachments,
    };
  });
}

export interface CreateTeamUploadInput {
  teamId: string;
  title: string;
  description?: string;
  category?: string;
  periodDate?: string;
  status?: ActivityStatus;
  files?: File[];
  existingFilePaths?: string[];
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

  const uploaded =
    input.files && input.files.length > 0
      ? await uploadFilesToStorage(client, input.teamId, input.files)
      : [];

  const filePaths = uploaded.map((u) => u.path);
  const filePath = filePaths[0] ?? null;
  const fileUrl = uploaded[0]?.url ?? null;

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
      file_paths: filePaths,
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

  const uploaded =
    input.files && input.files.length > 0
      ? await uploadFilesToStorage(client, input.teamId, input.files)
      : [];

  const retainedPaths = input.existingFilePaths ?? [];
  const combinedPaths = [...retainedPaths, ...uploaded.map((u) => u.path)];

  const updatePayload: Record<string, unknown> = {
    team_id: input.teamId,
    title: input.title,
    description: input.description ?? null,
    category: input.category ?? null,
    period_date: input.periodDate ?? null,
    status: input.status ?? 'Proses',
    file_paths: combinedPaths,
    file_path: combinedPaths[0] ?? null,
  };

  if (combinedPaths.length === 0) {
    updatePayload.file_url = null;
  } else if (uploaded.length > 0 && retainedPaths.length === 0) {
    updatePayload.file_url = uploaded[0].url;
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
