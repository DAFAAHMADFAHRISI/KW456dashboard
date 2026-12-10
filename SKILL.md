---
name: kw4-dashboard
description: >-
  Panduan pengembangan untuk proyek KW4Dashboard (React 19, TypeScript, Vite 8,
  Tailwind CSS v4, Supabase, Recharts, Framer Motion). Gunakan skill ini saat
  menambah halaman, komponen dashboard, integrasi Supabase/RLS, tipe data, atau
  melakukan build dan verifikasi pada workspace KW4Dashboard.
---

# KW4Dashboard Development Skill

Skill ini menyediakan konvensi, struktur proyek, alur data Supabase, dan langkah verifikasi untuk mengembangkan aplikasi **KW 456 — Enterprise Dashboard**.

Untuk detail lengkap struktur folder dan file, lihat [penjelasan.md](./penjelasan.md).

## Tech Stack & Konvensi

- **React 19 + TypeScript (Strict)**: `tsconfig.json` mengaktifkan `strict`, `noUnusedLocals`, `noUnusedParameters`, dan `erasableSyntaxOnly`. Hindari variabel/parameter tidak terpakai dan sintaks TypeScript yang tidak erasable (seperti `enum` atau parameter properties).
- **Tailwind CSS v4**: Dikonfigurasi via `@tailwindcss/vite` dan `@import "tailwindcss";` di `src/index.css` dengan warna resmi ATR/BPN (`--color-brand-blue`: `rgb(0, 60, 119)` / `#003C77` dan `--color-brand-gold`: `rgb(255, 194, 23)` / `#FFC217`). Font utama menggunakan `Inter` (`--font-sans`) dan `Plus Jakarta Sans` (`--font-display`).
- **Backend & Auth (Supabase)**: Menggunakan `@supabase/supabase-js` (`src/lib/supabase.ts`) yang terhubung ke PostgreSQL, Authentication, Storage (`team-files`), dan Row Level Security (`supabase/schema.sql`).
  - Role `admin` dapat mengakses, menambah, mengedit, dan menghapus seluruh data Tim 1–4.
  - Role `tim_1` s.d. `tim_4` hanya dapat mengakses dan mengelola data milik timnya sendiri.
  - Data progres tim, statistik pengumpulan, dan tabel aktivitas pada `Dashboard.tsx` diambil langsung dari Supabase (tidak menggunakan data dummy aktivitas di frontend).
- **Routing**: Dikelola di `src/App.tsx` menggunakan `react-router-dom` v7 (`/` -> `Dashboard`, `/login` -> `LoginPage`, `/input-data` -> `TeamInputPage`, `/aplikasi/:slug` -> `UnderConstruction`) dengan dukungan SPA Netlify (`public/_redirects`).
- **UI & Visualisasi**: Gunakan `lucide-react` untuk ikon, `recharts` untuk grafik, dan `framer-motion` untuk animasi transisi.

## Alur Kerja Penambahan Fitur

1. **Definisikan Tipe**: Tambahkan atau perbarui interface/type di `src/types/index.ts`.
2. **Skema & Query Supabase**: Perbarui `supabase/schema.sql` (beserta policy RLS) dan helper di `src/lib/supabase.ts` jika menambah tabel atau kolom baru.
3. **Metadata Statis UI**: `src/data/mockData.ts` hanya digunakan untuk konfigurasi navigasi (`SIDEBAR_NAV_ITEMS`), catatan aplikasi (`DASHBOARD_LAYOUT_NOTES`), periode magang (`INTERNSHIP_PERIOD`), dan kerangka fallback — jangan menambahkan data aktivitas/progres dummy di sana.
4. **Buat Komponen**:
   - Komponen UI umum -> `src/components/ui/`
   - Komponen kerangka halaman -> `src/components/layout/`
   - Komponen khusus dashboard -> `src/components/dashboard/`
5. **Daftarkan Halaman/Rute**: Tambahkan halaman baru di `src/pages/` lalu daftarkan rutenya di `src/App.tsx`.

## Perintah Pengembangan & Verifikasi

Jalankan perintah berikut di root workspace:

- **Menjalankan server lokal**:
  ```powershell
  npm run dev
  ```
- **Type-check dan build produksi** (wajib dijalankan setelah perubahan kode):
  ```powershell
  npm run build
  ```
  Pastikan `tsc` dan `vite build` selesai dengan exit code `0` tanpa error tipe maupun unused locals.
- **Preview hasil build**:
  ```powershell
  npm run preview
  ```
