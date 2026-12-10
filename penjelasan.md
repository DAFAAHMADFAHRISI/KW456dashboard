# Penjelasan Struktur Direktori KW4Dashboard

Dokumen ini menjelaskan struktur direktori, arsitektur integrasi **Supabase**, dan fungsi masing-masing folder serta berkas pada proyek **KW4Dashboard** (`KW 456 — Enterprise Dashboard`).

## Ringkasan Teknologi

- **Framework UI**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) dengan palet warna resmi `#003C77` (`brand-blue`) & `#FFC217` (`brand-gold`)
- **Backend & Database**: Supabase (`@supabase/supabase-js` — PostgreSQL, Auth, Storage, dan Row Level Security)
- **Routing & Hosting**: React Router DOM v7 + Netlify (`public/_redirects`)
- **Animasi**: Framer Motion
- **Grafik & Visualisasi**: Recharts
- **Ikon**: Lucide React

---

## Pohon Direktori

```text
KW4Dashboard/
├── dist/                         # Hasil build produksi (dihasilkan oleh `npm run build`)
├── node_modules/                 # Dependensi pihak ketiga yang terpasang via npm
├── public/                       # Aset statis publik (disajikan langsung dari root `/`)
│   ├── _redirects                # Aturan redirect SPA React Router untuk Netlify
│   ├── favicon.svg
│   ├── icons.svg
│   └── logo-atr-bpn.jpg
├── supabase/                     # Skema database & kebijakan keamanan Supabase
│   └── schema.sql                # Tabel teams, profiles, team_uploads, storage & RLS
├── src/                          # Kode sumber utama aplikasi
│   ├── assets/                   # Aset media yang di-import melalui bundler Vite
│   ├── components/               # Komponen React modular
│   │   ├── dashboard/            # Komponen fitur khusus halaman dashboard
│   │   │   ├── ActivityDetailModal.tsx  # Detail aktivitas + preview lampiran gambar
│   │   │   ├── AnalyticsChart.tsx
│   │   │   ├── ParticipantsModal.tsx    # Pop-up daftar seluruh 21 peserta magang
│   │   │   ├── QuickActions.tsx
│   │   │   ├── RecentActivities.tsx     # Tabel aktivitas (data dari Supabase)
│   │   │   ├── StatsCard.tsx
│   │   │   ├── TeamProgress.tsx         # Kartu progres per tim (data dari Supabase)
│   │   │   ├── TeamStatsChart.tsx       # Grafik pengumpulan & target tim
│   │   │   └── WelcomeSection.tsx
│   │   ├── layout/               # Komponen kerangka tata letak aplikasi
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── Navbar.tsx        # Breadcrumb, judul halaman & modal Catatan Aplikasi
│   │   │   └── Sidebar.tsx       # Menu utama & tombol Login/Akun di kiri bawah
│   │   └── ui/                   # Komponen UI umum yang dapat digunakan ulang
│   │       ├── Badge.tsx
│   │       └── Skeleton.tsx
│   ├── context/                  # React Context global
│   │   └── AuthContext.tsx       # State sesi login & profil role dari Supabase
│   ├── data/                     # Konfigurasi menu, catatan aplikasi & fallback metadata
│   │   └── mockData.ts
│   ├── lib/                      # Koneksi & helper API eksternal
│   │   └── supabase.ts           # Client Supabase, auth, CRUD team_uploads & storage
│   ├── pages/                    # Komponen level halaman (terhubung ke router)
│   │   ├── Dashboard.tsx         # Halaman utama (mengambil data live dari Supabase)
│   │   ├── LoginPage.tsx         # Halaman login akun Tim 1–4 & Admin (`/login`)
│   │   ├── TeamInputPage.tsx     # Halaman input, edit & hapus data tim (`/input-data`)
│   │   └── UnderConstruction.tsx
│   ├── types/                    # Definisi tipe & interface TypeScript terpusat
│   │   └── index.ts
│   ├── .env.example              # Template variabel environment Supabase (`VITE_*`)
│   ├── App.tsx                   # Konfigurasi routing utama aplikasi
│   ├── index.css                 # Konfigurasi Tailwind CSS v4, tema warna & scrollbar
│   └── main.tsx                  # Entry point React (`createRoot`)
├── .gitignore                    # Mengabaikan node_modules, dist, .env, dan *.local
├── index.html                    # Template HTML utama
├── package.json                  # Metadata proyek, daftar dependensi, dan skrip npm
├── package-lock.json             # Pengunci versi dependensi npm
├── penjelasan.md                 # Dokumentasi struktur proyek ini
├── SKILL.md                      # Instruksi skill Antigravity untuk proyek ini
├── tsconfig.json                 # Konfigurasi compiler TypeScript
└── vite.config.ts                # Konfigurasi Vite (plugin React & Tailwind CSS)
```

---

## Alur Data Supabase & Hak Akses Role

1. **Sumber Data Tunggal dari Supabase**:
   - Data tim (`public.teams`) dan data pengumpulan tugas/aktivitas (`public.team_uploads`) diambil langsung dari Supabase melalui `src/lib/supabase.ts`.
   - Data aktivitas dummy di `src/data/mockData.ts` (`RECENT_ACTIVITIES`) telah dikosongkan dan seluruh angka progres awal diset ke `0` agar tampilan selalu mencerminkan isi database Supabase yang sebenarnya.
2. **Pembagian Role (`public.profiles` & RLS)**:
   - **`admin`**: Dapat melihat, mengisi, mengedit, dan menghapus data serta lampiran milik seluruh tim (**Tim 1, 2, 3, dan 4**).
   - **`tim_1` s.d. `tim_4`**: Hanya dapat melihat, mengisi, mengedit, dan menghapus data serta lampiran milik timnya sendiri (dijamin oleh Row Level Security di PostgreSQL dan Storage bucket `team-files`).
3. **Alur Login & Input Data**:
   - Tombol **Login** berada di bagian kiri bawah `Sidebar.tsx` dan mengarahkan ke halaman `/login` (`LoginPage.tsx`).
   - Setelah login berhasil, pengguna diarahkan ke `/input-data` (`TeamInputPage.tsx`) untuk mengisi, mengedit, atau menghapus data kegiatan sesuai hak akses timnya, termasuk mengunggah lampiran gambar/file (opsional).
   - Lampiran gambar yang diunggah otomatis ditampilkan sebagai preview pada `ActivityDetailModal.tsx` saat pengguna mengklik detail aktivitas di Dashboard.
4. **Konfigurasi Environment (`.env` & Netlify)**:
   - Lokal: isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` pada file `.env` / `.env.local` (keduanya diabaikan Git lewat `.gitignore`).
   - Produksi (Netlify): tambahkan kedua variabel yang sama di **Site configuration → Environment variables**, lalu lakukan **Trigger deploy**.
