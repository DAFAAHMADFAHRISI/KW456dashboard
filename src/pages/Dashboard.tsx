import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { ActivityDetailModal } from '../components/dashboard/ActivityDetailModal';
import { ParticipantsModal } from '../components/dashboard/ParticipantsModal';
import { RecentActivities } from '../components/dashboard/RecentActivities';
import { StatsCard } from '../components/dashboard/StatsCard';
import { TeamProgress } from '../components/dashboard/TeamProgress';
import { TeamStatsChart } from '../components/dashboard/TeamStatsChart';
import { DashboardSkeleton } from '../components/ui/Skeleton';
import { STATS_CARDS } from '../data/mockData';
import type { ActivityRecord } from '../types';

export const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedActivity, setSelectedActivity] = useState<ActivityRecord | null>(null);
  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <DashboardLayout>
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
                  <StatsCard
                    key={card.id}
                    data={card}
                    index={index}
                    onClick={
                      card.id === 'stat-users'
                        ? () => setIsParticipantsOpen(true)
                        : undefined
                    }
                  />
                ))}
              </div>
            </section>

            {/* Progres Per Tim (5 Tim Utama Operasional) */}
            <TeamProgress />

            {/* Statistik Capaian & Pengumpulan Tim */}
            <TeamStatsChart />

            {/* Aktivitas & Tugas Terbaru */}
            <RecentActivities
              onInspectActivity={setSelectedActivity}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Detail Aktivitas */}
      <ActivityDetailModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
      />

      {/* Modal Daftar Peserta Magang */}
      <ParticipantsModal
        isOpen={isParticipantsOpen}
        onClose={() => setIsParticipantsOpen(false)}
      />
    </DashboardLayout>
  );
};
