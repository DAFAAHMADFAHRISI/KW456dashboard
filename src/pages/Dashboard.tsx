import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { WelcomeSection } from '../components/dashboard/WelcomeSection';
import { StatsCard } from '../components/dashboard/StatsCard';
import { AnalyticsChart } from '../components/dashboard/AnalyticsChart';
import { RecentActivities } from '../components/dashboard/RecentActivities';
import { QuickActions } from '../components/dashboard/QuickActions';
import { DashboardSkeleton } from '../components/ui/Skeleton';
import { Badge, STATUS_BADGE_MAP } from '../components/ui/Badge';
import { STATS_CARDS } from '../data/mockData';
import type { ActivityRecord } from '../types';

export const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<ActivityRecord | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, []);

  const showFeedback = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleRefresh = () => {
    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      showFeedback('Data dashboard KW 456 berhasil diperbarui.');
    }, 650);
  };

  return (
    <DashboardLayout
      globalSearch={globalSearch}
      onGlobalSearchChange={setGlobalSearch}
      onActionFeedback={showFeedback}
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
            {/* Welcome Section */}
            <WelcomeSection
              onRefresh={handleRefresh}
              onExport={() =>
                showFeedback('Ringkasan eksekutif KW 456 siap diunduh (simulasi UI).')
              }
            />

            {/* Statistics Cards */}
            <section aria-label="Ringkasan Statistik">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {STATS_CARDS.map((card, index) => (
                  <StatsCard key={card.id} data={card} index={index} />
                ))}
              </div>
            </section>

            {/* Analytics Dashboard */}
            <AnalyticsChart />

            {/* Recent Activities + Additional Information */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <RecentActivities
                  externalSearch={globalSearch}
                  onInspectActivity={(activity) => setSelectedActivity(activity)}
                />
              </div>

              <div>
                <QuickActions
                  onAction={(label) =>
                    showFeedback(`Aksi cepat "${label}" dipicu (simulasi UI).`)
                  }
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Activity Detail Modal */}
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
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-indigo-600">
                    Detail Aktivitas #{String(selectedActivity.no).padStart(2, '0')}
                  </span>
                  <h4 className="font-display mt-1 text-base font-bold text-slate-900">
                    {selectedActivity.name}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedActivity(null)}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Tutup modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Kategori</span>
                  <span className="font-semibold text-slate-800">
                    {selectedActivity.category}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Penanggung Jawab</span>
                  <span className="font-semibold text-slate-800">
                    {selectedActivity.user.name} ({selectedActivity.user.role})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Waktu Tercatat</span>
                  <span className="font-semibold text-slate-800">
                    {selectedActivity.date}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Status</span>
                  <Badge variant={STATUS_BADGE_MAP[selectedActivity.status]} dot>
                    {selectedActivity.status}
                  </Badge>
                </div>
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

      {/* Non-intrusive Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs font-medium text-white shadow-xl"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
};
