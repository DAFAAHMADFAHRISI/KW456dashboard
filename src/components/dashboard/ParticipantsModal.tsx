import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Users, X } from 'lucide-react';
import { TEAM_PROGRESS } from '../../data/mockData';
import type { TeamProgressItem } from '../../types';

interface ParticipantsModalProps {
  isOpen: boolean;
  teams?: TeamProgressItem[];
  onClose: () => void;
}

export const ParticipantsModal: React.FC<ParticipantsModalProps> = ({
  isOpen,
  teams = TEAM_PROGRESS,
  onClose,
}) => {
  const allParticipants = teams.flatMap((team) => team.members);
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="participants-modal-title"
            className="relative z-10 flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue-50 text-brand-blue">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h4
                    id="participants-modal-title"
                    className="font-display text-base font-bold text-slate-900"
                  >
                    Daftar Peserta Magang
                  </h4>
                  <p className="text-xs text-slate-500">
                    Total {allParticipants.length} peserta magang aktif
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                aria-label="Tutup daftar peserta"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body: Flat list of all participants */}
            <div className="overflow-y-auto px-6 py-4">
              <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {allParticipants.map((name, idx) => (
                  <li
                    key={name}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-800"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-blue text-[10px] font-bold text-brand-gold">
                      {idx + 1}
                    </span>
                    <span className="truncate">{name}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-3.5">
              <p className="text-[11px] text-slate-500">
                Tekan Esc atau klik di luar jendela untuk menutup
              </p>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-brand-blue px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-blue-light"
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
