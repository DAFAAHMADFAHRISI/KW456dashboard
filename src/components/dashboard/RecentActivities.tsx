import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  Search,
  Users,
} from 'lucide-react';
import { RECENT_ACTIVITIES, TEAM_PROGRESS } from '../../data/mockData';
import type { ActivityRecord, ActivityStatus, TeamProgressItem } from '../../types';
import { Badge, STATUS_BADGE_MAP } from '../ui/Badge';

interface RecentActivitiesProps {
  externalSearch?: string;
  activities?: ActivityRecord[];
  teams?: TeamProgressItem[];
  onInspectActivity: (activity: ActivityRecord) => void;
}

const STATUS_OPTIONS: ('Semua' | ActivityStatus)[] = [
  'Semua',
  'Selesai',
  'Proses',
  'Tertunda',
  'Dibatalkan',
];

const PAGE_SIZE = 10;

function matchesTeamFilter(item: ActivityRecord, teamFilter: string): boolean {
  if (teamFilter === 'Semua') return true;
  const escaped = teamFilter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`\\b${escaped}\\b`, 'i');
  return pattern.test(item.user.name) || pattern.test(item.category);
}

export const RecentActivities: React.FC<RecentActivitiesProps> = ({
  externalSearch = '',
  activities = RECENT_ACTIVITIES,
  teams = TEAM_PROGRESS,
  onInspectActivity,
}) => {
  const teamOptions = useMemo(() => teams.map((team) => team.teamNumber), [teams]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | ActivityStatus>('Semua');
  const [teamFilter, setTeamFilter] = useState<string>('Semua');
  const [currentPage, setCurrentPage] = useState(1);

  const effectiveSearch = (searchQuery || externalSearch).trim().toLowerCase();

  const filteredActivities = useMemo(() => {
    return activities.filter((item) => {
      const matchesStatus =
        statusFilter === 'Semua' || item.status === statusFilter;
      const matchesTeam = matchesTeamFilter(item, teamFilter);
      const matchesQuery =
        !effectiveSearch ||
        item.name.toLowerCase().includes(effectiveSearch) ||
        item.user.name.toLowerCase().includes(effectiveSearch) ||
        item.category.toLowerCase().includes(effectiveSearch);
      return matchesStatus && matchesTeam && matchesQuery;
    });
  }, [activities, effectiveSearch, statusFilter, teamFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredActivities.length / PAGE_SIZE));

  useEffect(() => {
    setCurrentPage(1);
  }, [effectiveSearch, statusFilter, teamFilter]);

  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredActivities.slice(start, start + PAGE_SIZE);
  }, [filteredActivities, currentPage]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-slate-200/80 bg-white shadow-xs"
    >
      {/* Header & Controls */}
      <div className="flex flex-col justify-between gap-3.5 border-b border-slate-100 p-4 sm:gap-4 sm:p-6 lg:flex-row lg:items-center">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">
            Aktivitas Terbaru
          </h3>
          <p className="text-xs text-slate-500">
            Catatan aktivitas operasional dan pembaruan tugas terkini
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
          {/* Search Input */}
          <div className="relative w-full sm:w-48">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari aktivitas..."
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/80 pr-3 pl-8 text-xs text-slate-700 placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5">
            {/* Team Filter */}
            <div className="relative">
              <Users className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <select
                value={teamFilter}
                onChange={(e) => setTeamFilter(e.target.value)}
                aria-label="Filter tim aktivitas"
                className="h-9 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/80 pr-7 pl-8 text-xs font-medium text-slate-700 focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 focus:outline-none sm:w-auto"
              >
                <option value="Semua">Semua Tim</option>
                {teamOptions.map((team) => (
                  <option key={team} value={team}>
                    {team}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="relative">
              <Filter className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as 'Semua' | ActivityStatus)
                }
                aria-label="Filter status aktivitas"
                className="h-9 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/80 pr-7 pl-8 text-xs font-medium text-slate-700 focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 focus:outline-none sm:w-auto"
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status === 'Semua' ? 'Semua Status' : status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Card List (< 768px) */}
      <div className="divide-y divide-slate-100 md:hidden">
        {paginatedRows.length > 0 ? (
          paginatedRows.map((item, idx) => {
            const rowNumber = (currentPage - 1) * PAGE_SIZE + idx + 1;
            return (
              <div key={item.id} className="space-y-2.5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                      #{String(rowNumber).padStart(2, '0')}
                    </span>
                    <Badge variant={STATUS_BADGE_MAP[item.status]} dot>
                      {item.status}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-slate-500">{item.date}</span>
                </div>

                <div>
                  <p className="text-xs leading-snug font-semibold text-slate-900">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{item.category}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-blue-50 text-[10px] font-bold text-brand-blue">
                      {item.user.initials}
                    </div>
                    <span className="truncate text-[11px] font-medium text-slate-700">
                      {item.user.name} • {item.user.role}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectActivity(item)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:border-brand-blue/30 hover:bg-brand-blue-50 hover:text-brand-blue"
                  >
                    <Eye className="h-3 w-3" />
                    Detail
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="px-4 py-8 text-center text-xs text-slate-500">
            Tidak ada aktivitas yang cocok dengan filter atau kata kunci pencarian.
          </div>
        )}
      </div>

      {/* Responsive Desktop/Tablet Table (>= 768px) */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              <th className="w-14 px-5 py-3.5">No.</th>
              <th className="px-4 py-3.5">Nama Aktivitas</th>
              <th className="px-4 py-3.5">Peserta / Tim</th>
              <th className="px-4 py-3.5">Tanggal</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedRows.length > 0 ? (
              paginatedRows.map((item, idx) => {
                const rowNumber = (currentPage - 1) * PAGE_SIZE + idx + 1;
                return (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  <td className="px-5 py-3.5 text-xs font-medium text-slate-500">
                    {String(rowNumber).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-xs font-semibold text-slate-900 sm:text-sm">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-400">{item.category}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-blue-50 text-[11px] font-bold text-brand-blue">
                        {item.user.initials}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-800">
                          {item.user.name}
                        </p>
                        <p className="text-[11px] text-slate-400">{item.user.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-xs whitespace-nowrap text-slate-500">
                    {item.date}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <Badge variant={STATUS_BADGE_MAP[item.status]} dot>
                      {item.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onInspectActivity(item)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-brand-blue/30 hover:bg-brand-blue-50 hover:text-brand-blue"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Detail
                    </button>
                  </td>
                </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-10 text-center text-xs text-slate-500"
                >
                  Tidak ada aktivitas yang cocok dengan filter atau kata kunci pencarian.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-4 py-3.5 sm:flex-row sm:px-6">
        <p className="text-xs text-slate-500">
          Menampilkan{' '}
          <span className="font-semibold text-slate-800">
            {filteredActivities.length === 0
              ? 0
              : (currentPage - 1) * PAGE_SIZE + 1}
          </span>
          –
          <span className="font-semibold text-slate-800">
            {Math.min(currentPage * PAGE_SIZE, filteredActivities.length)}
          </span>{' '}
          dari{' '}
          <span className="font-semibold text-slate-800">
            {filteredActivities.length}
          </span>{' '}
          aktivitas
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Halaman sebelumnya"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {Array.from({ length: totalPages }).map((_, idx) => {
            const pageNum = idx + 1;
            const active = pageNum === currentPage;
            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-brand-blue text-brand-gold shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-blue/30 hover:bg-brand-blue-50/50 hover:text-brand-blue'
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Halaman berikutnya"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.section>
  );
};
