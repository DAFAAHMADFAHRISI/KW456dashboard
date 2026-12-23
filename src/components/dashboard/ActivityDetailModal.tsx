import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Film,
  Image as ImageIcon,
  Info,
  MapPin,
  Paperclip,
  Users,
  X,
} from 'lucide-react';
import { TEAM_PROGRESS } from '../../data/mockData';
import type { ActivityRecord, AttachmentItem, TeamProgressItem } from '../../types';
import { Badge, STATUS_BADGE_MAP } from '../ui/Badge';

interface ActivityDetailModalProps {
  activity: ActivityRecord | null;
  teams?: TeamProgressItem[];
  onClose: () => void;
}

function getInvolvedTeams(
  activity: ActivityRecord,
  teams: TeamProgressItem[]
): TeamProgressItem[] {
  return teams.filter((team) => {
    const escaped = team.teamNumber.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`\\b${escaped}\\b`, 'i');
    return pattern.test(activity.user.name) || pattern.test(activity.category);
  });
}

function isImageAttachment(filePath?: string, fileUrl?: string): boolean {
  const target = (filePath || fileUrl || '').split('?')[0].toLowerCase();
  return /\.(png|jpe?g|webp|gif|svg|bmp)$/.test(target);
}

function isVideoAttachment(filePath?: string, fileUrl?: string): boolean {
  const target = (filePath || fileUrl || '').split('?')[0].toLowerCase();
  return /\.(mp4|webm|mov|m4v|ogg)$/.test(target);
}

function getAttachmentList(activity: ActivityRecord): AttachmentItem[] {
  if (activity.attachments && activity.attachments.length > 0) {
    return activity.attachments;
  }
  if (activity.fileUrl) {
    return [{ path: activity.filePath ?? activity.fileUrl, url: activity.fileUrl }];
  }
  return [];
}

export const ActivityDetailModal: React.FC<ActivityDetailModalProps> = ({
  activity,
  teams = TEAM_PROGRESS,
  onClose,
}) => {
  useEffect(() => {
    if (!activity) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activity, onClose]);

  const involvedTeams = activity ? getInvolvedTeams(activity, teams) : [];
  const attachments = activity ? getAttachmentList(activity) : [];

  return (
    <AnimatePresence>
      {activity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4">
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
            aria-labelledby="activity-detail-title"
            className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[88vh]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={STATUS_BADGE_MAP[activity.status]} dot>
                    {activity.status}
                  </Badge>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-slate-600 uppercase">
                    {activity.id}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    • {activity.category}
                  </span>
                </div>
                <h4
                  id="activity-detail-title"
                  className="font-display mt-2.5 text-base leading-snug font-bold text-slate-900 sm:text-lg"
                >
                  {activity.name}
                </h4>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                aria-label="Tutup detail aktivitas"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="space-y-5 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
              {/* Metadata Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-brand-blue" />
                    <span>Tanggal / Periode</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-900">
                    {activity.date}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-brand-gold-dark" />
                    <span>Lokasi / Unit Kerja</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-900">
                    {activity.location ?? 'Kantor Pertanahan (ATR/BPN) Kab. Sampang'}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                    <FileCheck2 className="h-3.5 w-3.5 text-brand-blue" />
                    <span>Output / Luaran</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-900">
                    {activity.deliverable ?? activity.category}
                  </p>
                </div>
              </div>

              {/* Description */}
              {activity.description && (
                <div>
                  <h5 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    Deskripsi Kegiatan
                  </h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {activity.description}
                  </p>
                </div>
              )}

              {/* Highlights / Work Steps */}
              {activity.highlights && activity.highlights.length > 0 && (
                <div>
                  <h5 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    Rincian Tahapan Pekerjaan
                  </h5>
                  <ul className="mt-2 space-y-2 rounded-xl border border-slate-100 bg-slate-50/50 p-3.5">
                    {activity.highlights.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Team Pelaksana (Nama Tim Saja) */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h5 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    <Users className="h-3.5 w-3.5 text-brand-blue" />
                    <span>Tim Pelaksana</span>
                  </h5>
                </div>

                {involvedTeams.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {involvedTeams.map((team) => (
                      <div
                        key={team.id}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2"
                      >
                        <span className="rounded-md bg-brand-blue px-2 py-0.5 text-[11px] font-bold text-brand-gold uppercase">
                          {team.teamNumber}
                        </span>
                        <span className="text-xs font-semibold text-slate-900">
                          {team.name}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                    <p className="text-xs font-semibold text-slate-900">
                      {activity.user.name}
                    </p>
                  </div>
                )}
              </div>

              {/* Lampiran Gambar / Video / File (Jika Ada) */}
              {attachments.length > 0 && (
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h5 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      <ImageIcon className="h-3.5 w-3.5 text-brand-blue" />
                      <span>Lampiran ({attachments.length})</span>
                    </h5>
                  </div>

                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {attachments.map((att, idx) => {
                      const isImg = isImageAttachment(att.path, att.url);
                      const isVid = isVideoAttachment(att.path, att.url);
                      const fileName =
                        att.path.split('/').pop()?.replace(/^\d+-\d+-|^\d+-/, '') ??
                        `Lampiran ${idx + 1}`;

                      if (isImg) {
                        return (
                          <div
                            key={att.path}
                            className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 p-2"
                          >
                            <img
                              src={att.url}
                              alt={fileName}
                              className="h-52 w-full rounded-lg object-contain bg-white"
                            />
                            <div className="mt-2 flex items-center justify-between gap-2 px-1">
                              <span className="truncate text-[11px] font-medium text-slate-600">
                                {fileName}
                              </span>
                              <a
                                href={att.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-brand-blue hover:underline"
                              >
                                <span>Buka</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        );
                      }

                      if (isVid) {
                        return (
                          <div
                            key={att.path}
                            className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 p-2 sm:col-span-2"
                          >
                            <video
                              src={att.url}
                              controls
                              preload="metadata"
                              className="max-h-72 w-full rounded-lg bg-black"
                            />
                            <div className="mt-2 flex items-center justify-between gap-2 px-1">
                              <span className="inline-flex items-center gap-1 truncate text-[11px] font-medium text-slate-600">
                                <Film className="h-3.5 w-3.5 shrink-0 text-brand-blue" />
                                <span className="truncate">{fileName}</span>
                              </span>
                              <a
                                href={att.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-brand-blue hover:underline"
                              >
                                <span>Buka Penuh</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <a
                          key={att.path}
                          href={att.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-2 rounded-xl border border-brand-blue/20 bg-brand-blue-50/70 px-3.5 py-2.5 text-xs font-semibold text-brand-blue transition-colors hover:bg-brand-blue-50"
                        >
                          <span className="inline-flex min-w-0 items-center gap-2">
                            <Paperclip className="h-4 w-4 shrink-0" />
                            <span className="truncate">{fileName}</span>
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Status Note */}
              {activity.notes && (
                <div className="flex items-start gap-2.5 rounded-xl border border-brand-blue/15 bg-brand-blue-50/70 p-3.5 text-xs text-brand-blue">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <p className="leading-relaxed">{activity.notes}</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-4 py-3 sm:px-6 sm:py-3.5">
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
