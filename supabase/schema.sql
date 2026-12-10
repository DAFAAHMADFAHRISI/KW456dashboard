-- =============================================================================
-- KW4Dashboard — Skema SQL Supabase & Row Level Security (RLS)
-- Role: admin, tim_1, tim_2, tim_3, tim_4
-- - admin : akses penuh ke seluruh data & upload Tim 1, 2, 3, 4
-- - tim_1..tim_4 : hanya bisa mengakses & meng-upload data milik timnya sendiri
-- =============================================================================

-- 1. Tabel Tim
create table if not exists public.teams (
  id text primary key,
  team_number text not null unique,
  name text not null,
  lead text not null,
  members_count integer not null default 0,
  members text[] not null default '{}',
  total_tasks integer not null default 3,
  accent_color text not null default 'indigo',
  created_at timestamptz not null default now()
);

-- Data awal 4 tim sesuai dashboard
insert into public.teams (id, team_number, name, lead, members_count, members, total_tasks, accent_color)
values
  (
    'team-1',
    'Tim 1',
    'Tim IT — Digitasi & Arsip',
    'Dafa Ahmad Fahrisi',
    4,
    array['Dafa Ahmad Fahrisi', 'Muhammad Haikal Abda''u', 'A. Fadillah', 'Agiel Maula'],
    3,
    'indigo'
  ),
  (
    'team-2',
    'Tim 2',
    'K4 — Monitoring & Evaluasi',
    'Windi Wulandari',
    4,
    array['Windi Wulandari', 'Rizqiya Ivada', 'Kun Fadhilah Aini', 'Lailatul Qomariyah'],
    3,
    'emerald'
  ),
  (
    'team-3',
    'Tim 3',
    'Tim Digitasi & Scan',
    'Fatmawati Sri Wahyuni',
    6,
    array['Fatmawati Sri Wahyuni', 'Tri Riski Ari Nugraha', 'Firda Farasyi', 'Holifatus Solehah', 'Sofiatul Jannah', 'Faiz Damara'],
    3,
    'sky'
  ),
  (
    'team-4',
    'Tim 4',
    'Tim Administrasi & Yuridis',
    'Neny Noviana Rahmadhani Putri',
    7,
    array['Neny Noviana Rahmadhani Putri', 'Jaka Dwi Sasmita', 'St. Rohimatul Jannah', 'Abdulloh Rizki', 'Agung Setiabudi Hidayatullah', 'Moh. Noer Dandy Maulana', 'Sirojuddin'],
    15,
    'amber'
  )
on conflict (id) do nothing;

-- 2. Tabel Profil & Role Pengguna (terhubung ke auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('admin', 'tim_1', 'tim_2', 'tim_3', 'tim_4')),
  team_id text references public.teams(id),
  created_at timestamptz not null default now(),
  constraint profiles_team_role_consistency check (
    (role = 'admin' and team_id is null)
    or (role = 'tim_1' and team_id = 'team-1')
    or (role = 'tim_2' and team_id = 'team-2')
    or (role = 'tim_3' and team_id = 'team-3')
    or (role = 'tim_4' and team_id = 'team-4')
  )
);

create index if not exists idx_profiles_role on public.profiles(role);
create index if not exists idx_profiles_team_id on public.profiles(team_id);

-- 3. Tabel Upload / Tugas Tim
create table if not exists public.team_uploads (
  id uuid primary key default gen_random_uuid(),
  team_id text not null references public.teams(id) on delete restrict,
  uploaded_by uuid not null references auth.users(id) on delete restrict,
  title text not null,
  description text,
  category text,
  period_date text,
  file_path text,
  file_url text,
  status text not null default 'Proses' check (status in ('Selesai', 'Proses', 'Tertunda', 'Dibatalkan')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_team_uploads_team_id on public.team_uploads(team_id);
create index if not exists idx_team_uploads_uploaded_by on public.team_uploads(uploaded_by);
create index if not exists idx_team_uploads_status on public.team_uploads(status);
create index if not exists idx_team_uploads_created_at on public.team_uploads(created_at desc);

-- Trigger otomatis memperbarui updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_team_uploads_updated_at on public.team_uploads;
create trigger trg_team_uploads_updated_at
  before update on public.team_uploads
  for each row
  execute function public.set_updated_at();

-- =============================================================================
-- 4. Aktifkan Row Level Security (RLS) pada semua tabel public
-- =============================================================================
alter table public.teams enable row level security;
alter table public.profiles enable row level security;
alter table public.team_uploads enable row level security;

-- Policy tabel teams:
-- Semua pengunjung (anon & authenticated) dapat melihat daftar tim; hanya admin yang dapat mengubah data tim
drop policy if exists "teams_select_authenticated" on public.teams;
drop policy if exists "teams_select_public" on public.teams;
create policy "teams_select_public"
  on public.teams for select
  to anon, authenticated
  using (true);

drop policy if exists "teams_admin_manage" on public.teams;
create policy "teams_admin_manage"
  on public.teams for all
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

-- Policy tabel profiles:
-- Setiap user hanya membaca baris profilnya sendiri (menghindari rekursi RLS)
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "profiles_admin_insert" on public.profiles;
create policy "profiles_admin_insert"
  on public.profiles for insert
  to authenticated
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

drop policy if exists "profiles_admin_update" on public.profiles;
create policy "profiles_admin_update"
  on public.profiles for update
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

-- Policy tabel team_uploads:
-- - admin: bisa SELECT, INSERT, UPDATE, DELETE semua data Tim 1, 2, 3, 4
-- - tim_1..tim_4: hanya bisa SELECT, INSERT, UPDATE, DELETE milik team_id sendiri
drop policy if exists "team_uploads_select" on public.team_uploads;
create policy "team_uploads_select"
  on public.team_uploads for select
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and (p.role = 'admin' or p.team_id = team_uploads.team_id)
    )
  );

drop policy if exists "team_uploads_insert" on public.team_uploads;
create policy "team_uploads_insert"
  on public.team_uploads for insert
  to authenticated
  with check (
    (select auth.uid()) = uploaded_by
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and (p.role = 'admin' or p.team_id = team_uploads.team_id)
    )
  );

drop policy if exists "team_uploads_update" on public.team_uploads;
create policy "team_uploads_update"
  on public.team_uploads for update
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and (p.role = 'admin' or p.team_id = team_uploads.team_id)
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and (p.role = 'admin' or p.team_id = team_uploads.team_id)
    )
  );

drop policy if exists "team_uploads_delete" on public.team_uploads;
create policy "team_uploads_delete"
  on public.team_uploads for delete
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and (p.role = 'admin' or p.team_id = team_uploads.team_id)
    )
  );

-- =============================================================================
-- 5. Storage Bucket (team-files) & RLS
-- Struktur folder file di storage: <team_id>/<nama_file> (contoh: team-1/laporan.pdf)
-- =============================================================================
insert into storage.buckets (id, name, public)
values ('team-files', 'team-files', false)
on conflict (id) do nothing;

drop policy if exists "team_files_select" on storage.objects;
create policy "team_files_select"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'team-files'
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and (p.role = 'admin' or p.team_id = (storage.foldername(name))[1])
    )
  );

drop policy if exists "team_files_insert" on storage.objects;
create policy "team_files_insert"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'team-files'
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and (p.role = 'admin' or p.team_id = (storage.foldername(name))[1])
    )
  );

drop policy if exists "team_files_update" on storage.objects;
create policy "team_files_update"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'team-files'
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and (p.role = 'admin' or p.team_id = (storage.foldername(name))[1])
    )
  )
  with check (
    bucket_id = 'team-files'
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and (p.role = 'admin' or p.team_id = (storage.foldername(name))[1])
    )
  );

drop policy if exists "team_files_delete" on storage.objects;
create policy "team_files_delete"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'team-files'
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and (p.role = 'admin' or p.team_id = (storage.foldername(name))[1])
    )
  );

-- =============================================================================
-- 6. Contoh Seed User Role (jalankan setelah membuat 5 akun di Authentication -> Users)
-- Ganti <UUID_*> dengan User UID masing-masing dari Supabase Authentication
-- =============================================================================
-- insert into public.profiles (id, full_name, role, team_id) values
--   ('<UUID_ADMIN>', 'Admin KW 456', 'admin', null),
--   ('<UUID_TIM_1>', 'Ketua Tim 1', 'tim_1', 'team-1'),
--   ('<UUID_TIM_2>', 'Ketua Tim 2', 'tim_2', 'team-2'),
--   ('<UUID_TIM_3>', 'Ketua Tim 3', 'tim_3', 'team-3'),
--   ('<UUID_TIM_4>', 'Ketua Tim 4', 'tim_4', 'team-4');
