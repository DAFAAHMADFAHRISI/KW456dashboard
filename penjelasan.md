# Penjelasan Struktur Direktori KW4Dashboard

Dokumen ini menjelaskan struktur direktori dan fungsi masing-masing folder serta berkas pada proyek **KW4Dashboard** (`KW 456 — Enterprise Dashboard`).

## Ringkasan Teknologi

- **Framework UI**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing**: React Router DOM v7
- **Animasi**: Framer Motion
- **Grafik & Visualisasi**: Recharts
- **Ikon**: Lucide React

---

## Pohon Direktori

```text
KW4Dashboard/
├── .agents/
│   └── skills/
│       └── kw4-dashboard/
│           └── SKILL.md          # Instruksi skill Antigravity untuk proyek ini
├── dist/                         # Hasil build produksi (dihasilkan oleh `npm run build`)
├── node_modules/                 # Dependensi pihak ketiga yang terpasang via npm
├── public/                       # Aset statis publik (disajikan langsung dari root `/`)
│   ├── favicon.svg
│   ├── icons.svg
│   └── logo-atr-bpn.jpg
├── src/                          # Kode sumber utama aplikasi
│   ├── assets/                   # Aset media yang di-import melalui bundler Vite
│   │   ├── hero.png
│   │   ├── typescript.svg
│   │   └── vite.svg
│   ├── components/               # Komponen React modular
│   │   ├── dashboard/            # Komponen fitur khusus halaman dashboard
│   │   │   ├── AnalyticsChart.tsx
│   │   │   ├── QuickActions.tsx
│   │   │   ├── RecentActivities.tsx
│   │   │   ├── StatsCard.tsx
│   │   │   ├── TeamProgress.tsx
│   │   │   ├── TeamStatsChart.tsx
│   │   │   └── WelcomeSection.tsx
│   │   ├── layout/               # Komponen kerangka tata letak aplikasi
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── Sidebar.tsx
│   │   └── ui/                   # Komponen UI umum yang dapat digunakan ulang
│   │       ├── Badge.tsx
│   │       └── Skeleton.tsx
│   ├── data/                     # Data statis dan mock data aplikasi
│   │   └── mockData.ts
│   ├── pages/                    # Komponen level halaman (terhubung ke router)
│   │   ├── Dashboard.tsx
│   │   └── UnderConstruction.tsx
│   ├── types/                    # Definisi tipe & interface TypeScript terpusat
│   │   └── index.ts
│   ├── App.tsx                   # Konfigurasi routing utama aplikasi
│   ├── index.css                 # Konfigurasi Tailwind CSS v4, font tema, dan scrollbar
│   └── main.tsx                  # Entry point React (`createRoot`)
├── .gitignore                    # Daftar file/folder yang diabaikan oleh Git
├── index.html                    # Template HTML utama (memuat font & elemen `#root`)
├── package.json                  # Metadata proyek, daftar dependensi, dan skrip npm
├── package-lock.json             # Pengunci versi dependensi npm
├── penjelasan.md                 # Dokumentasi struktur direktori proyek
├── tsconfig.json                 # Konfigurasi compiler TypeScript
└── vite.config.ts                # Konfigurasi Vite (plugin React & Tailwind CSS)
```

---

## Penjelasan Detail Setiap Bagian

### 1. Root Proyek
- **`index.html`**: Template HTML tunggal untuk SPA (*Single Page Application*). Mengatur bahasa dokumen (`id`), favicon, judul halaman, memuat Google Fonts (`Inter` dan `Plus Jakarta Sans`), serta menyediakan `<div id="root"></div>` untuk mounting React.
- **`package.json` & `package-lock.json`**: Menyimpan konfigurasi skrip (`dev`, `build`, `preview`) serta daftar dependensi produksi dan pengembangan.
- **`tsconfig.json`**: Mengaktifkan mode `strict` TypeScript dengan pemeriksaan `noUnusedLocals`, `noUnusedParameters`, dan `erasableSyntaxOnly` untuk menjaga kualitas kode.
- **`vite.config.ts`**: Mengonfigurasi Vite dengan plugin `@vitejs/plugin-react` dan `@tailwindcss/vite`.
- **`dist/`**: Folder output yang otomatis dibuat saat menjalankan `npm run build`. Tidak perlu diedit secara manual.

### 2. `public/` vs `src/assets/`
- **`public/`**: Berisi aset statis yang dapat diakses langsung melalui path URL root (contoh: `/logo-atr-bpn.jpg`). Cocok untuk favicon atau aset yang direferensikan langsung di `index.html`.
- **`src/assets/`**: Berisi gambar atau ikon yang di-import langsung di dalam kode TypeScript/React agar diproses dan dioptimalkan oleh Vite saat build.

### 3. `src/` (Kode Sumber Utama)
- **`main.tsx` & `App.tsx`**: `main.tsx` me-render komponen `App` ke DOM. `App.tsx` mengatur navigasi menggunakan `BrowserRouter` dengan rute utama `/`, rute dinamis `/aplikasi/:slug` (`UnderConstruction`), serta fallback `*` yang mengarahkan kembali ke `/`.
- **`index.css`**: Mengimpor Tailwind CSS v4 (`@import "tailwindcss";`), mendefinisikan token font `--font-sans` dan `--font-display`, warna latar dasar, serta gaya custom scrollbar.
- **`pages/`**: Berisi halaman utuh yang dipetakan ke rute:
  - `Dashboard.tsx`: Halaman utama yang menampilkan skeleton loading awal, kartu statistik (`StatsCard`), progres tim (`TeamProgress`), dan grafik capaian (`TeamStatsChart`) di dalam `DashboardLayout`.
  - `UnderConstruction.tsx`: Halaman placeholder untuk menu aplikasi yang sedang dalam pengembangan.
- **`components/`**: Dibagi berdasarkan tanggung jawab agar mudah dipelihara:
  - `layout/`: Mengatur struktur kerangka halaman (`DashboardLayout.tsx`, `Navbar.tsx`, `Sidebar.tsx`).
  - `dashboard/`: Berisi widget dan visualisasi khusus dashboard (`StatsCard.tsx`, `TeamProgress.tsx`, `TeamStatsChart.tsx`, `AnalyticsChart.tsx`, `RecentActivities.tsx`, `QuickActions.tsx`, `WelcomeSection.tsx`).
  - `ui/`: Komponen primitif yang bersifat generik dan reusable (`Badge.tsx`, `Skeleton.tsx`).
- **`data/mockData.ts`**: Sumber data sementara (mock) untuk kartu statistik, grafik, daftar tim, aktivitas, dan navigasi sebelum terhubung ke API backend.
- **`types/index.ts`**: Menyimpan seluruh tipe dan interface TypeScript (`PeriodFilter`, `ActivityStatus`, `NavItem`, `StatCardData`, `AnalyticsDataset`, dll.) agar konsisten di seluruh komponen.
