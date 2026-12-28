import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, X } from 'lucide-react';
import type { ActivityRecord, TeamProgressItem } from '../../types';
import { RecentActivities } from './RecentActivities';

interface TasksModalProps {
  isOpen: boolean;
  activities: ActivityRecord[];
  teams: TeamProgressItem[];
  onClose: () => void;
  onInspectActivity: (activity: ActivityRecord) => void;
}

export const TasksModal: React.FC<TasksModalProps> = ({
  isOpen,
  activities,
  teams,
  onClose,
  onInspectActivity,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-2.5 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tasks-modal-title"
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-brand-blue/20 bg-white shadow-2xl sm:max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-brand-blue px-4 py-3.5 text-white sm:gap-4 sm:px-6 sm:py-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-gold text-brand-blue sm:h-10 sm:w-10">
                  <Briefcase className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <h4
                    id="tasks-modal-title"
                    className="truncate font-display text-sm font-bold text-white sm:text-base"
                  >
                    Daftar Semua Tugas Berjalan ({activities.length})
                  </h4>
                  <p className="truncate text-[11px] text-white/80 sm:text-xs">
                    Seluruh catatan tugas &amp; aktivitas tim dengan filter tim, status, dan pencarian
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Tutup daftar tugas"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body: RecentActivities table + filters */}
            <div className="overflow-y-auto bg-slate-50/50 p-3 sm:p-5">
              <RecentActivities
                activities={activities}
                teams={teams}
                onInspectActivity={onInspectActivity}
              />
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/80 px-4 py-3 sm:px-6">
              <p className="text-[11px] text-slate-500">
                <span className="hidden sm:inline">Tekan Esc atau klik di luar jendela untuk menutup</span>
                <span className="sm:hidden">Ketuk di luar jendela untuk menutup</span>
              </p>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-xl bg-brand-blue px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-blue-light"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
