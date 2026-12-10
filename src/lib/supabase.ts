import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { ActivityStatus, SupabaseProfile, TeamUploadRecord } from '../types';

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
  return (data ?? []) as TeamUploadRecord[];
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
