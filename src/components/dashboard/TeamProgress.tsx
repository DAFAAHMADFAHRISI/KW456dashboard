import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, ChevronRight, UploadCloud, Users, X } from 'lucide-react';
import { INTERNSHIP_PERIOD, TEAM_PROGRESS } from '../../data/mockData';
import type { TeamProgressItem } from '../../types';
import { Badge, type BadgeVariant } from '../ui/Badge';

const BAR_COLORS: Record<TeamProgressItem['accentColor'], string> = {
  indigo: 'bg-brand-blue',
  emerald: 'bg-brand-gold',
  sky: 'bg-brand-blue-light',
  amber: 'bg-brand-gold-dark',
  violet: 'bg-brand-blue-dark',
};

const STATUS_VARIANT: Record<TeamProgressItem['status'], BadgeVariant> = {
  'On Track': 'info',
  Completed: 'success',
  'At Risk': 'warning',
  'Belum Ada Info': 'neutral',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

interface TeamProgressProps {
  teams?: TeamProgressItem[];
}

export const TeamProgress: React.FC<TeamProgressProps> = ({
  teams = TEAM_PROGRESS,
}) => {
  const [selectedTeam, setSelectedTeam] = useState<TeamProgressItem | null>(null);

  useEffect(() => {
    if (!selectedTeam) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedTeam(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedTeam]);

  const averageProgress =
    teams.length > 0
      ? Math.round(
          teams.reduce((acc, team) => acc + team.progress, 0) / teams.length
        )
      : 0;

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-6"
      >
        {/* Header */}
        <div className="mb-4 flex flex-col justify-between gap-3 sm:mb-5 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Progres Per Tim
            </h3>
            <p className="text-xs text-slate-500">
              Pantauan capaian tugas dan target dari {teams.length} tim utama operasional
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gold-50 px-2.5 py-1 text-[11px] font-semibold text-brand-blue ring-1 ring-inset ring-brand-gold/40 sm:px-3 sm:py-1.5 sm:text-xs">
              <Calendar className="h-3.5 w-3.5 text-brand-gold-dark" />
              {INTERNSHIP_PERIOD.shortLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 sm:px-3 sm:py-1.5 sm:text-xs">
              <Users className="h-3.5 w-3.5 text-slate-500" />
              {teams.length} Tim Aktif
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand-blue px-2.5 py-1 text-[11px] font-semibold text-brand-gold sm:px-3 sm:py-1.5 sm:text-xs">
              <CheckCircle2 className="h-3.5 w-3.5 text-brand-gold" />
              Rata-rata {averageProgress}%
            </span>
          </div>
        </div>

        {/* Teams List */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {teams.map((team, index) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.05 * index,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -2 }}
              className="flex flex-col justify-between rounded-xl border border-slate-200/70 bg-slate-50/50 p-4 transition-shadow hover:border-slate-300/80 hover:bg-white hover:shadow-sm"
            >
              <div>
                <div className="mb-2.5 flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-brand-blue px-2 py-0.5 text-[11px] font-bold text-brand-gold">
                      {team.teamNumber}
                    </span>
                    <Badge variant={STATUS_VARIANT[team.status]} dot>
                      {team.status}
                    </Badge>
                  </div>
                  <span className="font-display text-sm font-bold text-slate-900">
                    {team.progress}%
                  </span>
                </div>

                <h4 className="font-display text-sm font-bold text-slate-900">
                  {team.name}
                </h4>

                <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-slate-200/70 bg-white px-2.5 py-1.5 text-xs">
                  <UploadCloud className="h-3.5 w-3.5 shrink-0 text-brand-blue" />
                  <span className="text-slate-600">
                    Sudah upload:{' '}
                    <strong className="font-semibold text-slate-900">
                      {team.uploadedCount}
                    </strong>{' '}
                    pengumpulan
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[11px] text-slate-500">
                    <span>{team.membersCount} anggota</span>
                    <span className="font-semibold text-slate-700">
                      {team.completedTasks}/{team.totalTasks} tugas
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${team.progress}%` }}
                      transition={{
                        duration: 0.75,
                        delay: 0.1 + index * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`h-full rounded-full ${BAR_COLORS[team.accentColor]}`}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTeam(team)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-brand-blue/25 bg-brand-blue-50/70 px-3 py-1.5 text-xs font-semibold text-brand-blue transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white"
                >
                  <Users className="h-3.5 w-3.5" />
                  <span>Lihat Anggota</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Modal Daftar Anggota Tim */}
      <AnimatePresence>
        {selectedTeam && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTeam(null)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.18 }}
              role="dialog"
              aria-modal="true"
              className="relative z-10 flex max-h-[88vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-brand-blue px-2 py-0.5 text-xs font-bold text-brand-gold">
                      {selectedTeam.teamNumber}
                    </span>
                    <Badge variant={STATUS_VARIANT[selectedTeam.status]} dot>
                      {selectedTeam.status}
                    </Badge>
                  </div>
                  <h4 className="font-display mt-1.5 text-base font-bold text-slate-900">
                    {selectedTeam.name}
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {selectedTeam.membersCount} anggota • Sudah upload{' '}
                    <strong className="text-slate-800">{selectedTeam.uploadedCount}</strong>{' '}
                    pengumpulan ({selectedTeam.progress}%)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTeam(null)}
                  className="shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Tutup daftar anggota"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-2 overflow-y-auto px-5 py-4 sm:px-6">
                {selectedTeam.members.map((member) => (
                  <div
                    key={member}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-blue-50 text-xs font-bold text-brand-blue">
                      {getInitials(member)}
                    </div>
                    <p className="min-w-0 truncate text-xs font-semibold text-slate-900">
                      {member}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end border-t border-slate-100 bg-slate-50/60 px-5 py-3 sm:px-6">
                <button
                  type="button"
                  onClick={() => setSelectedTeam(null)}
                  className="rounded-xl bg-brand-blue px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-blue-light"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
