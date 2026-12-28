import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Download, RefreshCw, Sparkles } from 'lucide-react';
import { CURRENT_USER } from '../../data/mockData';

interface WelcomeSectionProps {
  onRefresh: () => void;
  onExport: () => void;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 11) return 'Selamat Pagi';
  if (hour < 15) return 'Selamat Siang';
  if (hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({
  onRefresh,
  onExport,
}) => {
  const formattedDate = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-brand-blue/20 bg-gradient-to-br from-brand-blue-dark via-brand-blue to-brand-blue-light p-6 text-white shadow-sm sm:p-7"
    >
      {/* Subtle decorative elements */}
      <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-brand-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-brand-gold/10 blur-3xl" />

      <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 backdrop-blur-xs">
            <Calendar className="h-3.5 w-3.5 text-brand-gold" />
            <span>{formattedDate}</span>
            <span className="text-white/30">•</span>
            <span className="inline-flex items-center gap-1 text-brand-gold">
              <Sparkles className="h-3 w-3" /> Sistem Optimal
            </span>
          </div>

          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-[26px]">
            {getGreeting()}, {CURRENT_USER.name}
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
            Ringkasan operasional <strong className="font-semibold text-white">Monitoring Kinerja</strong>{' '}
            menunjukkan peningkatan aktivitas sebesar{' '}
            <span className="font-semibold text-brand-gold">+14,2%</span> dibandingkan
            bulan lalu, dengan 38 proyek berjalan dan tingkat penyelesaian SLA di angka
            94,2%.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Muat Ulang Data
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={onExport}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-gold px-4 py-2.5 text-xs font-semibold text-brand-blue shadow-md shadow-black/20 transition-colors hover:bg-brand-gold-dark"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh Ringkasan
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
};
