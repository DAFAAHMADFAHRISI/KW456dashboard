import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Users, X } from 'lucide-react';
import { TEAM_PROGRESS } from '../../data/mockData';
import type { TeamProgressItem } from '../../types';

const TEAM_BADGE_STYLES: Record<
  TeamProgressItem['accentColor'],
  { badge: string; activeTab: string; dot: string; subtitle: string }
> = {
  indigo: {
    badge: 'bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-300',
    activeTab: 'bg-indigo-600 text-white ring-1 ring-inset ring-indigo-600',
    dot: 'bg-indigo-600',
    subtitle: 'text-indigo-700',
  },
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800 ring-1 ring-inset ring-emerald-300',
    activeTab: 'bg-emerald-600 text-white ring-1 ring-inset ring-emerald-600',
    dot: 'bg-emerald-600',
    subtitle: 'text-emerald-700',
  },
  sky: {
    badge: 'bg-sky-100 text-sky-800 ring-1 ring-inset ring-sky-300',
    activeTab: 'bg-sky-600 text-white ring-1 ring-inset ring-sky-600',
    dot: 'bg-sky-500',
    subtitle: 'text-sky-700',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-900 ring-1 ring-inset ring-amber-300',
    activeTab: 'bg-amber-500 text-slate-950 ring-1 ring-inset ring-amber-500',
    dot: 'bg-amber-500',
    subtitle: 'text-amber-700',
  },
  violet: {
    badge: 'bg-violet-100 text-violet-800 ring-1 ring-inset ring-violet-300',
    activeTab: 'bg-violet-600 text-white ring-1 ring-inset ring-violet-600',
    dot: 'bg-violet-600',
    subtitle: 'text-violet-700',
  },
};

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
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeam, setSelectedTeam] = useState<string>('Semua');

  const allParticipants = useMemo(
    () =>
      teams.flatMap((team) =>
        team.members.map((name) => ({
          name,
          teamNumber: team.teamNumber,
          teamName: team.name,
          accentColor: team.accentColor,
        }))
      ),
    [teams]
  );

  const filteredParticipants = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allParticipants.filter((participant) => {
      const matchesTeam =
        selectedTeam === 'Semua' || participant.teamNumber === selectedTeam;
      const matchesQuery =
        !query ||
        participant.name.toLowerCase().includes(query) ||
        participant.teamNumber.toLowerCase().includes(query) ||
        participant.teamName.toLowerCase().includes(query);
      return matchesTeam && matchesQuery;
    });
  }, [allParticipants, searchQuery, selectedTeam]);

  useEffect(() => {
    if (!isOpen) {
      setSearchQuery('');
      setSelectedTeam('Semua');
      return;
    }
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
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="participants-modal-title"
            className="relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-brand-blue/20 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 bg-brand-blue px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gold text-brand-blue">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h4
                    id="participants-modal-title"
                    className="font-display text-base font-bold text-white"
                  >
                    Daftar Peserta Magang ({allParticipants.length})
                  </h4>
                  <p className="text-xs text-white/80">
                    {filteredParticipants.length === allParticipants.length
                      ? `Total ${allParticipants.length} peserta magang aktif dengan filter pencarian dan tim`
                      : `Menampilkan ${filteredParticipants.length} dari ${allParticipants.length} peserta magang`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Tutup daftar peserta"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto bg-slate-50/50 p-4 sm:p-5">
              <div className="rounded-2xl border border-slate-200/80 bg-white shadow-xs">
                {/* Search & Per-Team Filter Bar */}
                <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:p-5 lg:flex-row lg:items-center">
                  <div
                    className="flex flex-wrap items-center gap-1.5"
                    role="group"
                    aria-label="Filter peserta per tim"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedTeam('Semua')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        selectedTeam === 'Semua'
                          ? 'bg-brand-blue text-white'
                          : 'bg-slate-50 text-slate-600 ring-1 ring-inset ring-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Semua ({allParticipants.length})
                    </button>
                    {teams.map((team) => {
                      const isActive = selectedTeam === team.teamNumber;
                      const teamStyle =
                        TEAM_BADGE_STYLES[team.accentColor] ??
                        TEAM_BADGE_STYLES.indigo;
                      return (
                        <button
                          key={team.id}
                          type="button"
                          onClick={() => setSelectedTeam(team.teamNumber)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                            isActive
                              ? teamStyle.activeTab
                              : 'bg-slate-50 text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isActive ? 'bg-current opacity-90' : teamStyle.dot
                            }`}
                          />
                          {team.teamNumber} ({team.members.length})
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative w-full lg:w-64">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari nama peserta atau tim..."
                      aria-label="Cari nama peserta magang"
                      className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/80 pr-8 pl-8 text-xs text-slate-700 placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Hapus pencarian"
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Participants Grid */}
                <div className="p-4 sm:p-5">
                  {filteredParticipants.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-10 text-center">
                      <p className="text-xs font-medium text-slate-600">
                        Tidak ada peserta yang sesuai dengan pencarian atau filter tim.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedTeam('Semua');
                        }}
                        className="mt-2.5 rounded-lg bg-brand-blue-50 px-3 py-1.5 text-[11px] font-semibold text-brand-blue transition-colors hover:bg-brand-blue-100"
                      >
                        Reset Filter
                      </button>
                    </div>
                  ) : (
                    <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredParticipants.map((participant, idx) => {
                        const teamStyle =
                          TEAM_BADGE_STYLES[participant.accentColor] ??
                          TEAM_BADGE_STYLES.indigo;
                        return (
                          <li
                            key={`${participant.teamNumber}-${participant.name}`}
                            className="flex items-center justify-between gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2.5 text-xs text-slate-800"
                          >
                            <div className="flex min-w-0 flex-1 items-center gap-2.5">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-blue text-[11px] font-bold text-brand-gold">
                                {idx + 1}
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="truncate font-semibold text-slate-800">
                                  {participant.name}
                                </p>
                                <p
                                  className={`truncate text-[11px] font-medium ${teamStyle.subtitle}`}
                                >
                                  {participant.teamName}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold ${teamStyle.badge}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${teamStyle.dot}`}
                              />
                              {participant.teamNumber}
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/80 px-6 py-3">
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
