import type {
  ActivityRecord,
  AnalyticsDataset,
  NavItem,
  NotificationItem,
  PeriodFilter,
  StatCardData,
  SummaryMetric,
  SystemServiceStatus,
  TeamProgressItem,
  UpdateItem,
  UserProfile,
} from '../types';

export const INTERNSHIP_PERIOD = {
  label: '16 November 2026 – 15 Mei 2027',
  shortLabel: '16 Nov 2026 – 15 Mei 2027',
  cycle: 'Evaluasi Setiap 2 Minggu',
  totalPeriods: 13,
};

export const CURRENT_USER: UserProfile = {
  name: 'Dafa Ahmad Fahrisi',
  role: 'Head of Operations',
  email: 'dafa.ahmad@kw456.co.id',
  department: 'Enterprise Management',
  initials: 'DA',
  avatarColor: 'bg-indigo-600',
};

export const SIDEBAR_NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/',
    description:
      'Pusat pemantauan utama KW 456 yang menampilkan ringkasan statistik peserta magang, progres tiap tim, grafik capaian proyek, dan daftar aktivitas terbaru.',
  },
  {
    id: 'digitasi-otomatis',
    label: 'Digitasi Otomatis',
    href: 'https://digitasiotomatisbatch3.netlify.app/',
    external: true,
    description:
      'Aplikasi otomasi proses digitasi bidang tanah dan dokumen pertanahan untuk mempercepat pengolahan data spasial secara akurat.',
  },
  {
    id: 'dokumentasi-magang',
    label: 'Dokumentasi Magang',
    href: 'https://maganghubbpnsampangbatch3.netlify.app/',
    external: true,
    description:
      'Portal dokumentasi kegiatan, laporan, dan arsip pelaksanaan program magang di Kantor Pertanahan (ATR/BPN) Sampang Batch 3.',
  },
  {
    id: 'animasi-tangan',
    label: 'Animasi Tangan',
    href: 'https://masibacth3.netlify.app/',
    external: true,
    description:
      'Aplikasi interaktif berbasis animasi tangan untuk visualisasi, edukasi, dan presentasi materi Batch 3.',
  },
];

export const DASHBOARD_LAYOUT_NOTES: { title: string; description: string }[] = [
  {
    title: 'Ringkasan Statistik',
    description:
      'Menampilkan jumlah peserta magang aktif beserta pembagian tim dan total proyek yang sedang berjalan.',
  },
  {
    title: 'Progres Per Tim',
    description:
      'Menampilkan status capaian dan daftar anggota masing-masing tim operasional (Tim 1 hingga Tim 4).',
  },
  {
    title: 'Statistik Capaian & Pengumpulan Tim',
    description:
      'Visualisasi grafik perbandingan target dan hasil pengumpulan tugas dari seluruh tim.',
  },
  {
    title: 'Aktivitas & Tugas Terbaru',
    description:
      'Tabel riwayat aktivitas operasional lengkap dengan filter status, pencarian lokal, dan detail tiap aktivitas.',
  },
];

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Laporan Kuartal IV Siap',
    description: 'Rekapitulasi performa operasional Q4 telah selesai diproses.',
    time: '5 menit lalu',
    unread: true,
    type: 'success',
  },
  {
    id: 'notif-2',
    title: 'Persetujuan Anggaran Divisi IT',
    description: 'Menunggu tinjauan untuk pengajuan infrastruktur cloud.',
    time: '32 menit lalu',
    unread: true,
    type: 'warning',
  },
  {
    id: 'notif-3',
    title: 'Sinkronisasi Data Selesai',
    description: 'Integrasi data modul gudang pusat berjalan normal.',
    time: '2 jam lalu',
    unread: false,
    type: 'info',
  },
];

export const STATS_CARDS: StatCardData[] = [
  {
    id: 'stat-users',
    title: 'Peserta Magang',
    value: '21',
    change: 8.6,
    changeLabel: 'terbagi dalam 4 tim',
    iconName: 'users',
    accentColor: 'sky',
    sparkline: [
      { value: 45 },
      { value: 48 },
      { value: 50 },
      { value: 54 },
      { value: 53 },
      { value: 60 },
      { value: 66 },
    ],
  },
  {
    id: 'stat-projects',
    title: 'Proyek Berjalan',
    value: '38',
    change: 4.5,
    changeLabel: 'proyek aktif baru',
    iconName: 'briefcase',
    accentColor: 'emerald',
    sparkline: [
      { value: 24 },
      { value: 26 },
      { value: 25 },
      { value: 29 },
      { value: 34 },
      { value: 35 },
      { value: 38 },
    ],
  },
];

export const ANALYTICS_BY_PERIOD: Record<PeriodFilter, AnalyticsDataset> = {
  '7d': {
    trend: [
      { label: 'Sen', aktivitas: 320, target: 300 },
      { label: 'Sel', aktivitas: 385, target: 320 },
      { label: 'Rab', aktivitas: 360, target: 340 },
      { label: 'Kam', aktivitas: 440, target: 360 },
      { label: 'Jum', aktivitas: 490, target: 400 },
      { label: 'Sab', aktivitas: 295, target: 280 },
      { label: 'Min', aktivitas: 240, target: 250 },
    ],
    comparison: [
      { label: 'Sen', operasional: 180, pengembangan: 140 },
      { label: 'Sel', operasional: 215, pengembangan: 170 },
      { label: 'Rab', operasional: 200, pengembangan: 160 },
      { label: 'Kam', operasional: 250, pengembangan: 190 },
      { label: 'Jum', operasional: 280, pengembangan: 210 },
      { label: 'Sab', operasional: 175, pengembangan: 120 },
      { label: 'Min', operasional: 145, pengembangan: 95 },
    ],
    distribution: [
      { name: 'Operasional', value: 42, color: '#4f46e5' },
      { name: 'Pengembangan', value: 28, color: '#0ea5e9' },
      { name: 'Keuangan', value: 18, color: '#10b981' },
      { name: 'Dukungan', value: 12, color: '#f59e0b' },
    ],
  },
  '30d': {
    trend: [
      { label: 'Mgg 1', aktivitas: 1420, target: 1300 },
      { label: 'Mgg 2', aktivitas: 1680, target: 1450 },
      { label: 'Mgg 3', aktivitas: 1590, target: 1550 },
      { label: 'Mgg 4', aktivitas: 1940, target: 1700 },
    ],
    comparison: [
      { label: 'Mgg 1', operasional: 820, pengembangan: 600 },
      { label: 'Mgg 2', operasional: 940, pengembangan: 740 },
      { label: 'Mgg 3', operasional: 890, pengembangan: 700 },
      { label: 'Mgg 4', operasional: 1120, pengembangan: 820 },
    ],
    distribution: [
      { name: 'Operasional', value: 45, color: '#4f46e5' },
      { name: 'Pengembangan', value: 26, color: '#0ea5e9' },
      { name: 'Keuangan', value: 19, color: '#10b981' },
      { name: 'Dukungan', value: 10, color: '#f59e0b' },
    ],
  },
  '12m': {
    trend: [
      { label: 'Jan', aktivitas: 4200, target: 4000 },
      { label: 'Feb', aktivitas: 4650, target: 4200 },
      { label: 'Mar', aktivitas: 5100, target: 4500 },
      { label: 'Apr', aktivitas: 4890, target: 4700 },
      { label: 'Mei', aktivitas: 5420, target: 5000 },
      { label: 'Jun', aktivitas: 5890, target: 5200 },
      { label: 'Jul', aktivitas: 6150, target: 5500 },
      { label: 'Agu', aktivitas: 5980, target: 5700 },
      { label: 'Sep', aktivitas: 6420, target: 6000 },
      { label: 'Okt', aktivitas: 6890, target: 6200 },
      { label: 'Nov', aktivitas: 7240, target: 6500 },
      { label: 'Des', aktivitas: 7680, target: 6800 },
    ],
    comparison: [
      { label: 'Q1', operasional: 7800, pengembangan: 6150 },
      { label: 'Q2', operasional: 9100, pengembangan: 7100 },
      { label: 'Q3', operasional: 10450, pengembangan: 8100 },
      { label: 'Q4', operasional: 12300, pengembangan: 9510 },
    ],
    distribution: [
      { name: 'Operasional', value: 48, color: '#4f46e5' },
      { name: 'Pengembangan', value: 24, color: '#0ea5e9' },
      { name: 'Keuangan', value: 17, color: '#10b981' },
      { name: 'Dukungan', value: 11, color: '#f59e0b' },
    ],
  },
};

export const RECENT_ACTIVITIES: ActivityRecord[] = [
  {
    id: 'act-00',
    no: 1,
    name: 'Menyelesaikan Digitasi Kelurahan GunungSekar (Tahun 1984 - 2021)',
    category: 'Digitasi & Arsip',
    user: { name: 'Seluruh Tim Magang', initials: '21', role: '21 Peserta Magang' },
    date: '16 - 27 Nov 2026',
    status: 'Selesai',
  },
  {
    id: 'act-01',
    no: 2,
    name: 'Digitasi Otomatis',
    category: 'Tim 1 • Tim IT — Digitasi & Arsip',
    user: { name: 'Tim 1 (IT)', initials: 'T1', role: 'Lead: Dafa Ahmad Fahrisi • 4 anggota' },
    date: '30 Nov - 13 Des 2026',
    status: 'Proses',
  },
  {
    id: 'act-02',
    no: 3,
    name: 'Monitoring Kinerja Peserta',
    category: 'Tim 2 • K4 — Monitoring & Evaluasi',
    user: { name: 'Tim 2 (K4)', initials: 'T2', role: 'Lead: Windi Wulandari • 4 anggota' },
    date: '30 Nov - 13 Des 2026',
    status: 'Proses',
  },
  {
    id: 'act-03',
    no: 4,
    name: 'Pengisian berkas permohonan pengakuan hak atau konversi, ⁠Input data berkas permohonan pengakuan hak atau konversi',
    category: 'Tim 4 • Tim Administrasi & Yuridis',
    user: { name: 'Tim 4 (Administrasi & Yuridis)', initials: '7', role: 'Lead: Neny Noviana Rahmadhani Putri • 7 anggota' },
    date: '16 Nov 2026',
    status: 'Selesai',
  },
  {
    id: 'act-04',
    no: 5,
    name: 'Koreksi berkas permohonan jual beli tanah',
    category: 'Tim 4 • Tim Administrasi & Yuridis',
    user: { name: 'Tim 4 (Administrasi & Yuridis)', initials: '7', role: 'Lead: Neny Noviana Rahmadhani Putri • 7 anggota' },
    date: '17 Nov 2026',
    status: 'Selesai',
  },
  {
    id: 'act-05',
    no: 6,
    name: 'Memverifikasi kelengkapan dan kesesuaian dokumen permohonan peralihan hak atas tanah ( Jual Beli maupun Hibah)',
    category: 'Tim 4 • Tim Administrasi & Yuridis',
    user: { name: 'Tim 4 (Administrasi & Yuridis)', initials: '7', role: 'Lead: Neny Noviana Rahmadhani Putri • 7 anggota' },
    date: '18 Nov 2026',
    status: 'Selesai',
  },
  {
    id: 'act-06',
    no: 7,
    name: 'Mengoreksi berkas PTSL (pendaftaran tanah sistematis lengkap)',
    category: 'Tim 4 • Tim Administrasi & Yuridis',
    user: { name: 'Tim 4 (Administrasi & Yuridis)', initials: '7', role: 'Lead: Neny Noviana Rahmadhani Putri • 7 anggota' },
    date: '19 - 25 Nov 2026',
    status: 'Selesai',
  },
  {
    id: 'act-07',
    no: 8,
    name: 'Melakukan penyerahan sertipikat PTSL ( pendaftaran tanah sistematis lengkap) di desa batuporon barat)',
    category: 'Tim 4 • Tim Administrasi & Yuridis',
    user: { name: 'Tim 4 (Administrasi & Yuridis)', initials: '7', role: 'Lead: Neny Noviana Rahmadhani Putri • 7 anggota' },
    date: '26 Nov 2026',
    status: 'Selesai',
  },
  {
    id: 'act-08',
    no: 9,
    name: 'Melakukan entry data berkas fisik konversi',
    category: 'Tim 4 • Tim Administrasi & Yuridis',
    user: { name: 'Tim 4 (Administrasi & Yuridis)', initials: '7', role: 'Lead: Neny Noviana Rahmadhani Putri • 7 anggota' },
    date: '27 Nov 2026',
    status: 'Selesai',
  },
  {
    id: 'act-09',
    no: 10,
    name: 'Pencocokan data berkas fisik PTSL dengan data Eviden',
    category: 'Tim 4 • Tim Administrasi & Yuridis',
    user: { name: 'Tim 4 (Administrasi & Yuridis)', initials: '7', role: 'Lead: Neny Noviana Rahmadhani Putri • 7 anggota' },
    date: '30 Nov - 3 Des 2026',
    status: 'Selesai',
  },
  {
    id: 'act-10',
    no: 11,
    name: 'Mencetak berkas SPS ( surat perintah setor ) , Berita Acara ( BA ) , Pengumuman data fisik dan data yuridis sebagai kelengkapan berkas PTSL',
    category: 'Tim 4 • Tim Administrasi & Yuridis',
    user: { name: 'Tim 4 (Administrasi & Yuridis)', initials: '7', role: 'Lead: Neny Noviana Rahmadhani Putri • 7 anggota' },
    date: '04 - 07 Des 2026',
    status: 'Selesai',
  },
  {
    id: 'act-11',
    no: 12,
    name: '⁠Input Data berkas permohonan pengakuan hak atau konversi pada berkas wakaf',
    category: 'Tim 4 • Tim Administrasi & Yuridis',
    user: { name: 'Tim 4 (Administrasi & Yuridis)', initials: '7', role: 'Lead: Neny Noviana Rahmadhani Putri • 7 anggota' },
    date: '07 Des 2026',
    status: 'Selesai',
  },
  {
    id: 'act-12',
    no: 13,
    name: 'Pemetaan kualitas data kw 4',
    category: 'Tim 2 • Tim K4',
    user: { name: 'Tim 2 (K 4)', initials: '4', role: 'Lead: Windy Wulandari • 4 anggota' },
    date: '07 Des 2026',
    status: 'Proses',
  },
  {
    id: 'act-13',
    no: 14,
    name: 'Melakukan entry data persil untuk kel. Gunung Sekar kec. Sampang',
    category: 'Tim 2 • Tim K4',
    user: { name: 'Tim 2 (K 4)', initials: '4', role: 'Lead: Windy Wulandari • 4 anggota' },
    date: '07 Des 2026',
    status: 'Proses',
  }


];

export const RECENT_UPDATES: UpdateItem[] = [
  {
    id: 'upd-1',
    title: 'Rilis KW 456 Core v2.4.1',
    description: 'Peningkatan performa pemrosesan laporan hingga 35% lebih cepat.',
    time: 'Hari ini, 08:30',
    tag: 'Sistem',
  },
  {
    id: 'upd-2',
    title: 'Kebijakan Keamanan Akses Baru',
    description: 'Autentikasi dua faktor wajib aktif untuk seluruh akses admin.',
    time: 'Kemarin, 17:00',
    tag: 'Keamanan',
  },
  {
    id: 'upd-3',
    title: 'Penambahan Kapasitas Penyimpanan',
    description: 'Kuota arsip dokumen perusahaan ditingkatkan menjadi 5 TB.',
    time: '01 Des 2026',
    tag: 'Infrastruktur',
  },
];

export const SUMMARY_METRICS: SummaryMetric[] = [
  {
    label: 'Target Kuartal IV',
    value: '86%',
    sublabel: 'Rp 2,48 M dari Rp 2,88 M',
    progress: 86,
  },
  {
    label: 'Kapasitas Server Aktif',
    value: '62%',
    sublabel: 'Optimal untuk beban puncak',
    progress: 62,
  },
  {
    label: 'Tiket Dukungan Terselesaikan',
    value: '94%',
    sublabel: '142 dari 151 tiket bulan ini',
    progress: 94,
  },
];

export const SYSTEM_STATUS_ITEMS: SystemServiceStatus[] = [
  {
    id: 'srv-1',
    name: 'API Gateway Utama',
    status: 'Operational',
    uptime: '99.98%',
    latency: '24 ms',
  },
  {
    id: 'srv-2',
    name: 'Database Cluster',
    status: 'Operational',
    uptime: '99.95%',
    latency: '12 ms',
  },
  {
    id: 'srv-3',
    name: 'Layanan Notifikasi',
    status: 'Operational',
    uptime: '99.90%',
    latency: '41 ms',
  },
  {
    id: 'srv-4',
    name: 'Mesin Sinkronisasi ERP',
    status: 'Maintenance',
    uptime: '98.70%',
    latency: '110 ms',
  },
];

export const TEAM_PROGRESS: TeamProgressItem[] = [
  {
    id: 'team-1',
    teamNumber: 'Tim 1',
    name: 'Tim IT — Digitasi & Arsip',
    lead: 'Dafa Ahmad Fahrisi',
    membersCount: 4,
    members: [
      'Dafa Ahmad Fahrisi',
      "Muhammad Haikal Abda'u",
      'A. Fadillah',
      'Agiel Maula',

    ],
    uploadedCount: 1,
    completedTasks: 1,
    totalTasks: 3,
    progress: 33,
    status: 'On Track',
    accentColor: 'indigo',
  },
  {
    id: 'team-2',
    teamNumber: 'Tim 2',
    name: 'K4 — Monitoring & Evaluasi',
    lead: 'Windi Wulandari',
    membersCount: 4,
    members: [
      'Windi Wulandari',
      'Rizqiya Ivada',
      'Kun Fadhilah Aini',
      'Lailatul Qomariyah',
    ],
    uploadedCount: 1,
    completedTasks: 1,
    totalTasks: 3,
    progress: 33,
    status: 'On Track',
    accentColor: 'emerald',
  },
  {
    id: 'team-3',
    teamNumber: 'Tim 3',
    name: 'Tim Digitasi & Scan',
    lead: 'Fatmawati Sri Wahyuni',
    membersCount: 6,
    members: [
      'Fatmawati Sri Wahyuni',
      'Tri Riski Ari Nugraha',
      'Firda Farasyi',
      'Holifatus Solehah',
      'Sofiatul Jannah',
      'Faiz Damara',
    ],
    uploadedCount: 0,
    completedTasks: 0,
    totalTasks: 3,
    progress: 0,
    status: 'Belum Ada Info',
    accentColor: 'sky',
  },
  {
    id: 'team-4',
    teamNumber: 'Tim 4',
    name: 'Tim Administrasi & Yuridis',
    lead: 'Neny Noviana Rahmadhani Putri',
    membersCount: 7,
    members: [
      'Neny Noviana Rahmadhani Putri',
      'Jaka Dwi Sasmita',
      'St. Rohimatul Jannah',
      'Abdulloh Rizki',
      'Agung Setiabudi Hidayatullah',
      'Moh. Noer Dandy Maulana',
      'Sirojuddin',
    ],
    uploadedCount: 9,
    completedTasks: 9,
    totalTasks: 15,
    progress: 60,
    status: 'On Track',
    accentColor: 'amber',
  },
];
