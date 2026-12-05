import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { RecentActivities } from '../components/dashboard/RecentActivities';
import { StatsCard } from '../components/dashboard/StatsCard';
import { TeamProgress } from '../components/dashboard/TeamProgress';
import { TeamStatsChart } from '../components/dashboard/TeamStatsChart';
import { Badge, STATUS_BADGE_MAP } from '../components/ui/Badge';
import { DashboardSkeleton } from '../components/ui/Skeleton';
import { STATS_CARDS } from '../data/mockData';
import type { ActivityRecord } from '../types';

export const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [globalSearch, setGlobalSearch] = useState('');
  const [selectedActivity, setSelectedActivity] = useState<ActivityRecord | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <DashboardLayout
      globalSearch={globalSearch}
      onGlobalSearchChange={setGlobalSearch}
    >
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <DashboardSkeleton />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* Statistics Cards */}
            <section aria-label="Ringkasan Statistik">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {STATS_CARDS.map((card, index) => (
                  <StatsCard key={card.id} data={card} index={index} />
                ))}
              </div>
            </section>

            {/* Progres Per Tim (5 Tim Utama Operasional) */}
            <TeamProgress />

            {/* Statistik Capaian & Pengumpulan Tim */}
            <TeamStatsChart />

            {/* Aktivitas & Tugas Terbaru */}
            <RecentActivities
              externalSearch={globalSearch}
              onInspectActivity={setSelectedActivity}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Detail Aktivitas */}
      <AnimatePresence>
        {selectedActivity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedActivity(null)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <Badge variant={STATUS_BADGE_MAP[selectedActivity.status]} dot>
                    {selectedActivity.status}
                  </Badge>
                  <h4 className="font-display mt-2 text-base font-bold text-slate-900">
                    {selectedActivity.name}
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {selectedActivity.category} • {selectedActivity.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedActivity(null)}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Tutup detail aktivitas"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                <p className="text-[11px] font-medium text-slate-500">Pelaksana</p>
                <p className="mt-1 text-xs font-semibold text-slate-900">
                  {selectedActivity.user.name}
                </p>
                <p className="text-[11px] text-slate-500">
                  {selectedActivity.user.role}
                </p>
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedActivity(null)}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
};
