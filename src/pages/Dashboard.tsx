import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { ActivityDetailModal } from '../components/dashboard/ActivityDetailModal';
import { ParticipantsModal } from '../components/dashboard/ParticipantsModal';
import { StatsCard } from '../components/dashboard/StatsCard';
import { TasksModal } from '../components/dashboard/TasksModal';
import { TeamProgress } from '../components/dashboard/TeamProgress';
import { TeamStatsChart } from '../components/dashboard/TeamStatsChart';
import { DashboardSkeleton } from '../components/ui/Skeleton';
import { STATS_CARDS, TEAM_PROGRESS } from '../data/mockData';
import {
  fetchTeams,
  fetchTeamUploads,
  isSupabaseConfigured,
} from '../lib/supabase';
import type {
  ActivityRecord,
  StatCardData,
  TeamProgressItem,
  TeamUploadRecord,
} from '../types';

export const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedActivity, setSelectedActivity] = useState<ActivityRecord | null>(null);
  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);
  const [isTasksModalOpen, setIsTasksModalOpen] = useState(false);

  const [baseTeams, setBaseTeams] = useState<TeamProgressItem[]>(TEAM_PROGRESS);
  const [uploads, setUploads] = useState<TeamUploadRecord[]>([]);

  useEffect(() => {
    let active = true;

    const loadDashboardData = async () => {
      if (!isSupabaseConfigured) {
        if (active) setIsLoading(false);
        return;
      }

      try {
        const [teamsData, uploadsData] = await Promise.all([
          fetchTeams().catch(() => TEAM_PROGRESS),
          fetchTeamUploads().catch(() => []),
        ]);

        if (!active) return;
        if (teamsData.length > 0) {
          setBaseTeams(teamsData);
        }
        setUploads(uploadsData);
      } finally {
        if (active) setIsLoading(false);
      }
    };

    void loadDashboardData();

    return () => {
      active = false;
    };
  }, []);

  const teamsWithProgress = useMemo<TeamProgressItem[]>(() => {
    return baseTeams.map((team) => {
      const teamUploads = uploads.filter((u) => u.team_id === team.id);
      const totalTasks = teamUploads.length;
      const completedTasks = teamUploads.filter(
        (u) => u.status === 'Selesai'
      ).length;
      const uploadedCount = completedTasks;
      const progress =
        totalTasks > 0
          ? Math.min(
              100,
              Math.round((completedTasks / totalTasks) * 10000) / 100
            )
          : 0;

      let status: TeamProgressItem['status'] = 'Belum Ada Info';
      if (totalTasks > 0) {
        status = completedTasks >= totalTasks ? 'Completed' : 'On Track';
      }

      return {
        ...team,
        uploadedCount,
        completedTasks,
        totalTasks,
        progress,
        status,
      };
    });
  }, [baseTeams, uploads]);

  const activities = useMemo<ActivityRecord[]>(() => {
    return uploads.map((item, idx) => {
      const team = baseTeams.find((t) => t.id === item.team_id);
      const teamNumber = team?.teamNumber ?? item.team_id;
      const teamName = team?.name ?? '';

      return {
        id: item.id.slice(0, 8).toUpperCase(),
        no: idx + 1,
        name: item.title,
        category: `${teamNumber}${item.category ? ` • ${item.category}` : teamName ? ` • ${teamName}` : ''}`,
        user: {
          name: teamNumber,
          initials: teamNumber.replace(/\D/g, '') || 'T',
          role: teamName || 'Tim Pelaksana',
        },
        date:
          item.period_date ??
          new Date(item.created_at).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
        status: item.status,
        description: item.description ?? undefined,
        deliverable:
          (item.attachments && item.attachments.length > 0) || item.file_url
            ? 'Dokumen / Lampiran Terupload'
            : undefined,
        notes:
          (item.attachments && item.attachments.length > 0) || item.file_url
            ? 'File tersimpan di Supabase Storage'
            : undefined,
        fileUrl: item.file_url ?? undefined,
        filePath: item.file_path ?? undefined,
        attachments: item.attachments,
      };
    });
  }, [uploads, baseTeams]);

  const statsCards = useMemo<StatCardData[]>(() => {
    const totalParticipants = baseTeams.reduce(
      (sum, t) => sum + t.membersCount,
      0
    );

    return STATS_CARDS.map((card) => {
      if (card.id === 'stat-users') {
        return {
          ...card,
          value: String(totalParticipants),
          changeLabel: `terbagi dalam ${baseTeams.length} tim`,
        };
      }
      if (card.id === 'stat-projects') {
        return {
          ...card,
          value: String(uploads.length),
          changeLabel: '',
        };
      }
      return card;
    });
  }, [baseTeams, uploads.length]);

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
            className="space-y-4 sm:space-y-6"
          >
            {/* Statistics Cards */}
            <section aria-label="Ringkasan Statistik">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {statsCards.map((card, index) => (
                  <StatsCard
                    key={card.id}
                    data={card}
                    index={index}
                    onClick={
                      card.id === 'stat-users'
                        ? () => setIsParticipantsOpen(true)
                        : card.id === 'stat-projects'
                          ? () => setIsTasksModalOpen(true)
                          : undefined
                    }
                  />
                ))}
              </div>
            </section>

            {/* Progres Per Tim */}
            <TeamProgress teams={teamsWithProgress} />

            {/* Statistik Capaian & Pengumpulan Tim */}
            <TeamStatsChart teams={teamsWithProgress} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Daftar Semua Tugas Berjalan */}
      <TasksModal
        isOpen={isTasksModalOpen}
        activities={activities}
        teams={teamsWithProgress}
        onClose={() => setIsTasksModalOpen(false)}
        onInspectActivity={setSelectedActivity}
      />

      {/* Modal Detail Aktivitas */}
      <ActivityDetailModal
        activity={selectedActivity}
        teams={teamsWithProgress}
        onClose={() => setSelectedActivity(null)}
      />

      {/* Modal Daftar Peserta Magang */}
      <ParticipantsModal
        isOpen={isParticipantsOpen}
        teams={teamsWithProgress}
        onClose={() => setIsParticipantsOpen(false)}
      />
    </DashboardLayout>
  );
};
