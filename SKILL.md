---
name: kw4-dashboard
description: >-
  Panduan pengembangan untuk proyek KW4Dashboard (React 19, TypeScript, Vite 8,
  Tailwind CSS v4, Recharts, Framer Motion). Gunakan skill ini saat menambah
  halaman, komponen dashboard, tipe data, atau melakukan build dan verifikasi
  pada workspace KW4Dashboard.
---

# KW4Dashboard Development Skill

Skill ini menyediakan konvensi, struktur proyek, dan langkah verifikasi untuk mengembangkan aplikasi **KW 456 — Enterprise Dashboard**.

Untuk detail lengkap struktur folder dan file, lihat [penjelasan.md](../../../penjelasan.md).

## Tech Stack & Konvensi

- **React 19 + TypeScript (Strict)**: `tsconfig.json` mengaktifkan `strict`, `noUnusedLocals`, `noUnusedParameters`, dan `erasableSyntaxOnly`. Hindari variabel/parameter tidak terpakai dan sintaks TypeScript yang tidak erasable (seperti `enum` atau parameter properties).
- **Tailwind CSS v4**: Dikonfigurasi via `@tailwindcss/vite` dan `@import "tailwindcss";` di `src/index.css`. Font utama menggunakan `Inter` (`--font-sans`) dan `Plus Jakarta Sans` (`--font-display`).
- **Routing**: Dikelola di `src/App.tsx` menggunakan `react-router-dom` v7 (`/` -> `Dashboard`, `/aplikasi/:slug` -> `UnderConstruction`).
- **UI & Visualisasi**: Gunakan `lucide-react` untuk ikon, `recharts` untuk grafik, dan `framer-motion` untuk animasi transisi.

## Alur Kerja Penambahan Fitur

1. **Definisikan Tipe**: Tambahkan atau perbarui interface/type di `src/types/index.ts`.
2. **Siapkan Data**: Jika masih menggunakan data lokal, tambahkan di `src/data/mockData.ts`.
3. **Buat Komponen**:
   - Komponen UI umum -> `src/components/ui/`
   - Komponen kerangka halaman -> `src/components/layout/`
   - Komponen khusus dashboard -> `src/components/dashboard/`
4. **Daftarkan Halaman/Rute**: Tambahkan halaman baru di `src/pages/` lalu daftarkan rutenya di `src/App.tsx`.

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
