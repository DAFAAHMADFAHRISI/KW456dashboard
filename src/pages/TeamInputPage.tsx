import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  FileText,
  Film,
  Image as ImageIcon,
  Loader2,
  Paperclip,
  Pencil,
  Plus,
  PlusCircle,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Badge, STATUS_BADGE_MAP } from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';
import { TEAM_PROGRESS } from '../data/mockData';
import {
  createTeamUpload,
  deleteTeamUpload,
  fetchTeamUploads,
  updateTeamUpload,
  updateTeamUploadStatus,
} from '../lib/supabase';
import type { ActivityStatus, AttachmentItem, TeamUploadRecord } from '../types';

const STATUS_OPTIONS: ActivityStatus[] = [
  'Proses',
  'Selesai',
  'Tertunda',
  'Dibatalkan',
];

const MIN_INTERNSHIP_DATE = '2026-11-16';
const MAX_INTERNSHIP_DATE = '2027-05-15';

function getInitialDate(): string {
  const today = new Date().toISOString().slice(0, 10);
  if (today < MIN_INTERNSHIP_DATE) return MIN_INTERNSHIP_DATE;
  if (today > MAX_INTERNSHIP_DATE) return MAX_INTERNSHIP_DATE;
  return today;
}

function formatDateIndonesian(isoDate: string): string {
  if (!isoDate) return '';
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

const MONTH_MAP_ID: Record<string, string> = {
  jan: '01',
  feb: '02',
  mar: '03',
  apr: '04',
  mei: '05',
  may: '05',
  jun: '06',
  jul: '07',
  agu: '08',
  ags: '08',
  aug: '08',
  sep: '09',
  okt: '10',
  oct: '10',
  nov: '11',
  des: '12',
  dec: '12',
};

function parseDisplayDateToIso(value: string | null): string {
  if (!value) return getInitialDate();
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parts = value.trim().split(/\s+/);
  if (parts.length === 3) {
    const day = parts[0].padStart(2, '0');
    const month = MONTH_MAP_ID[parts[1].toLowerCase()];
    const year = parts[2];
    if (month && /^\d{4}$/.test(year)) {
      return `${year}-${month}-${day}`;
    }
  }
  return getInitialDate();
}

export const TeamInputPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, profile, loading } = useAuth();

  const isAdmin = profile?.role === 'admin';
  const defaultTeamId = profile?.team_id ?? '';

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedTeamId, setSelectedTeamId] = useState<string>(defaultTeamId);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [periodDate, setPeriodDate] = useState(getInitialDate);
  const [status, setStatus] = useState<ActivityStatus>('Proses');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [existingAttachments, setExistingAttachments] = useState<AttachmentItem[]>([]);

  const [uploads, setUploads] = useState<TeamUploadRecord[]>([]);
  const [fetching, setFetching] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [filterTeam, setFilterTeam] = useState<string>('all');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login', { replace: true });
    }
  }, [loading, user, navigate]);

  useEffect(() => {
    if (profile?.role === 'admin' && !selectedTeamId) {
      setSelectedTeamId(TEAM_PROGRESS[0].id);
    } else if (profile?.team_id) {
      setSelectedTeamId(profile.team_id);
    }
  }, [profile?.role, profile?.team_id, selectedTeamId]);

  const loadUploads = useCallback(async () => {
    if (!user) return;
    setFetching(true);
    try {
      const data = await fetchTeamUploads();
      setUploads(data);
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Gagal memuat data upload dari Supabase.',
      });
    } finally {
      setFetching(false);
    }
  }, [user]);

  useEffect(() => {
    void loadUploads();
  }, [loadUploads]);

  const activeTeamMeta = useMemo(
    () => TEAM_PROGRESS.find((t) => t.id === selectedTeamId) ?? null,
    [selectedTeamId]
  );

  const visibleUploads = useMemo(() => {
    if (!isAdmin) {
      return profile?.team_id
        ? uploads.filter((item) => item.team_id === profile.team_id)
        : [];
    }
    if (filterTeam === 'all') return uploads;
    return uploads.filter((item) => item.team_id === filterTeam);
  }, [uploads, isAdmin, filterTeam, profile?.team_id]);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('');
    setPeriodDate(getInitialDate());
    setStatus('Proses');
    setDescription('');
    setFiles([]);
    setExistingAttachments([]);
  };

  const handleStartEdit = (item: TeamUploadRecord) => {
    setFeedback(null);
    setEditingId(item.id);
    if (isAdmin) {
      setSelectedTeamId(item.team_id);
    }
    setTitle(item.title);
    setCategory(item.category ?? '');
    setPeriodDate(parseDisplayDateToIso(item.period_date));
    setStatus(item.status);
    setDescription(item.description ?? '');
    setFiles([]);
    const existing =
      item.attachments && item.attachments.length > 0
        ? item.attachments
        : item.file_path && item.file_url
          ? [{ path: item.file_path, url: item.file_url }]
          : [];
    setExistingAttachments(existing);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddFiles = (selectedList: FileList | null) => {
    if (!selectedList || selectedList.length === 0) return;
    const incoming = Array.from(selectedList);
    setFiles((prev) => [...prev, ...incoming]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveNewFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleRemoveExistingAttachment = (path: string) => {
    setExistingAttachments((prev) => prev.filter((att) => att.path !== path));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const targetTeamId = isAdmin
      ? selectedTeamId
      : profile?.team_id;

    if (!targetTeamId) {
      setFeedback({
        type: 'error',
        message: 'Profil tim akun Anda belum terbaca. Pastikan policy RLS & tabel profiles di Supabase sudah benar.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        teamId: targetTeamId,
        title: title.trim(),
        category: category.trim() || activeTeamMeta?.name,
        periodDate: formatDateIndonesian(periodDate),
        status,
        description: description.trim() || undefined,
        files,
        existingFilePaths: existingAttachments.map((att) => att.path),
      };

      if (editingId) {
        await updateTeamUpload(editingId, payload);
        setFeedback({
          type: 'success',
          message: `Data berhasil diperbarui untuk ${activeTeamMeta?.teamNumber ?? targetTeamId}.`,
        });
      } else {
        await createTeamUpload(payload);
        setFeedback({
          type: 'success',
          message: `Data berhasil disimpan untuk ${activeTeamMeta?.teamNumber ?? targetTeamId}.`,
        });
      }

      resetForm();
      await loadUploads();
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error ? err.message : 'Gagal menyimpan data ke Supabase.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id: string, nextStatus: ActivityStatus) => {
    try {
      await updateTeamUploadStatus(id, nextStatus);
      setUploads((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: nextStatus } : item
        )
      );
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error ? err.message : 'Gagal memperbarui status tugas.',
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTeamUpload(id);
      setUploads((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error ? err.message : 'Gagal menghapus data tugas.',
      });
    }
  };

  if (loading) {
    return (
      <DashboardLayout pageTitle="Input Data Tim">
        <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-brand-blue" />
          Memuat sesi akun...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout pageTitle="Input Data Tim">
      <div className="space-y-4 sm:space-y-6">
        {/* Top Banner Info Akun & Tombol Kembali */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-brand-blue/20 bg-brand-blue p-4 text-white shadow-xs sm:flex-row sm:items-center sm:p-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-brand-gold px-2.5 py-0.5 text-xs font-bold text-brand-blue uppercase">
                {isAdmin
                  ? 'Admin (Semua Tim)'
                  : (activeTeamMeta?.teamNumber ?? 'Akun')}
              </span>
              <span className="truncate text-sm font-semibold text-white">
                {profile?.full_name ?? user?.email}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-white/80">
              {!profile
                ? 'Profil role akun belum termuat. Jalankan pembaruan policy RLS di Supabase SQL Editor lalu muat ulang halaman.'
                : isAdmin
                  ? 'Anda masuk sebagai Admin dan dapat mengisi maupun memantau data seluruh Tim 1–4.'
                  : `Anda masuk sebagai ${activeTeamMeta?.teamNumber ?? ''} (${activeTeamMeta?.name ?? ''}) dan hanya dapat mengelola data tim Anda sendiri.`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-brand-gold px-3.5 py-2 text-xs font-bold text-brand-blue transition-colors hover:bg-brand-gold-dark sm:w-auto"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Lihat Dashboard</span>
          </button>
        </div>

        {/* Alert Feedback */}
        {feedback && (
          <div
            className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs ${feedback.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-rose-200 bg-rose-50 text-rose-700'
              }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-5">
          {/* Form Input Data Tim */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-6 lg:col-span-2"
          >
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                {editingId ? (
                  <Pencil className="h-4 w-4 text-brand-blue" />
                ) : (
                  <PlusCircle className="h-4 w-4 text-brand-blue" />
                )}
                <h2 className="font-display text-base font-bold text-slate-900">
                  {editingId ? 'Edit Data Tim' : 'Form Pengisian Data Tim'}
                </h2>
              </div>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <X className="h-3 w-3" />
                  <span>Batal</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Tim Pelaksana
                </label>
                {isAdmin ? (
                  <select
                    value={selectedTeamId}
                    onChange={(e) => setSelectedTeamId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none"
                  >
                    {TEAM_PROGRESS.map((team) => (
                      <option key={team.id} value={team.id}>
                        {team.teamNumber} — {team.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="rounded-xl border border-brand-blue/20 bg-brand-blue-50/70 px-3 py-2 text-sm font-semibold text-brand-blue">
                    {activeTeamMeta
                      ? `${activeTeamMeta.teamNumber} — ${activeTeamMeta.name}`
                      : 'Memuat tim akun...'}
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="task-title"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Nama Tugas / Kegiatan *
                </label>
                <input
                  id="task-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="task-date"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Tanggal (Klik untuk pilih)
                  </label>
                  <input
                    id="task-date"
                    type="date"
                    required
                    min={MIN_INTERNSHIP_DATE}
                    max={MAX_INTERNSHIP_DATE}
                    value={periodDate}
                    onChange={(e) => setPeriodDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="task-status"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Status
                  </label>
                  <select
                    id="task-status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ActivityStatus)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="task-category"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Kategori / Divisi
                </label>
                <input
                  id="task-category"
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="task-desc"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Deskripsi / Catatan Progres
                </label>
                <textarea
                  id="task-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="task-file"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Lampiran Foto / Video / File (Opsional)
                  </label>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title="Tambah foto, video, atau file"
                    className="inline-flex items-center gap-1 rounded-lg bg-brand-blue-50 px-2.5 py-1 text-[11px] font-bold text-brand-blue transition-colors hover:bg-brand-blue hover:text-brand-gold"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah</span>
                  </button>
                </div>

                {/* Daftar lampiran lama (saat edit) + file baru yang dipilih */}
                {(existingAttachments.length > 0 || files.length > 0) && (
                  <div className="mb-2 space-y-1.5">
                    {existingAttachments.map((att) => {
                      const cleanName =
                        att.path.split('/').pop()?.replace(/^\d+-\d+-|^\d+-/, '') ??
                        att.path;
                      return (
                        <div
                          key={att.path}
                          className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <Paperclip className="h-3.5 w-3.5 shrink-0 text-brand-blue" />
                            <span className="truncate">{cleanName}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveExistingAttachment(att.path)}
                            aria-label="Hapus lampiran"
                            className="rounded p-0.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}

                    {files.map((itemFile, idx) => {
                      const isVid = itemFile.type.startsWith('video/');
                      const isImg = itemFile.type.startsWith('image/');
                      return (
                        <div
                          key={`${itemFile.name}-${idx}`}
                          className="flex items-center justify-between gap-2 rounded-xl border border-brand-blue/25 bg-brand-blue-50/50 px-3 py-1.5 text-xs text-brand-blue"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            {isVid ? (
                              <Film className="h-3.5 w-3.5 shrink-0" />
                            ) : isImg ? (
                              <ImageIcon className="h-3.5 w-3.5 shrink-0" />
                            ) : (
                              <Paperclip className="h-3.5 w-3.5 shrink-0" />
                            )}
                            <span className="truncate">{itemFile.name}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveNewFile(idx)}
                            aria-label="Hapus file"
                            className="rounded p-0.5 text-brand-blue/70 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-brand-blue/30 bg-brand-blue-50/40 px-3.5 py-2.5 text-xs font-medium text-brand-blue transition-colors hover:border-brand-blue hover:bg-brand-blue-50"
                >
                  <Plus className="h-4 w-4 shrink-0" />
                  <span>
                    {files.length > 0 || existingAttachments.length > 0
                      ? 'Tambah foto / video / file lagi'
                      : 'Pilih foto, video, atau file (opsional)'}
                  </span>
                </button>
                <input
                  ref={fileInputRef}
                  id="task-file"
                  type="file"
                  multiple
                  accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx"
                  className="hidden"
                  onChange={(e) => handleAddFiles(e.target.files)}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-4 py-2.5 text-sm font-bold text-brand-gold shadow-xs transition-colors hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                <UploadCloud className="h-4 w-4" />
                <span>
                  {submitting
                    ? 'Menyimpan...'
                    : editingId
                      ? 'Simpan Perubahan'
                      : 'Simpan Data Tim'}
                </span>
              </button>
            </form>
          </motion.section>

          {/* Daftar Data Tersimpan dari Supabase */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-6 lg:col-span-3"
          >
            <div className="mb-4 flex flex-col justify-between gap-3 border-b border-slate-100 pb-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Data Tersimpan ({visibleUploads.length})
                </h2>
                <p className="text-xs text-slate-500">
                  {isAdmin
                    ? 'Menampilkan data upload dari seluruh tim (Tim 1–4)'
                    : `Menampilkan data milik ${activeTeamMeta?.teamNumber ?? 'tim Anda'}`}
                </p>
              </div>

              {isAdmin && (
                <select
                  value={filterTeam}
                  onChange={(e) => setFilterTeam(e.target.value)}
                  aria-label="Filter data berdasarkan tim"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-brand-blue focus:outline-none sm:w-auto sm:py-1.5"
                >
                  <option value="all">Semua Tim</option>
                  {TEAM_PROGRESS.map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.teamNumber}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {fetching ? (
              <div className="flex items-center justify-center py-12 text-xs text-slate-500">
                <Loader2 className="mr-2 h-4 w-4 animate-spin text-brand-blue" />
                Memuat data dari Supabase...
              </div>
            ) : visibleUploads.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-12 text-center">
                <FileText className="mx-auto h-8 w-8 text-slate-300" />
                <p className="mt-2 text-xs font-medium text-slate-600">
                  Belum ada data yang diinput untuk tim ini.
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Silakan isi form pengisian data untuk menambahkan data baru.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {visibleUploads.map((item) => {
                  const teamMeta = TEAM_PROGRESS.find((t) => t.id === item.team_id);
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 transition-colors hover:border-brand-blue/30 hover:bg-white"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-brand-blue px-2 py-0.5 text-[11px] font-bold text-brand-gold">
                            {teamMeta?.teamNumber ?? item.team_id}
                          </span>
                          <Badge variant={STATUS_BADGE_MAP[item.status]} dot>
                            {item.status}
                          </Badge>
                          {item.period_date && (
                            <span className="text-[11px] text-slate-500">
                              {item.period_date}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <select
                            value={item.status}
                            onChange={(e) =>
                              void handleStatusChange(
                                item.id,
                                e.target.value as ActivityStatus
                              )
                            }
                            aria-label="Ubah status"
                            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 focus:border-brand-blue focus:outline-none"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => handleStartEdit(item)}
                            title="Edit data"
                            aria-label="Edit data"
                            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-brand-blue-50 hover:text-brand-blue"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(item.id)}
                            title="Hapus data"
                            aria-label="Hapus data"
                            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <h3 className="mt-2 break-words text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="mt-1 break-words text-xs leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      )}
                      {(() => {
                        const attList =
                          item.attachments && item.attachments.length > 0
                            ? item.attachments
                            : item.file_url
                              ? [{ path: item.file_path ?? item.file_url, url: item.file_url }]
                              : [];
                        if (attList.length === 0) return null;
                        return (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {attList.map((att, idx) => (
                              <a
                                key={att.path}
                                href={att.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg border border-brand-blue/20 bg-brand-blue-50/60 px-2.5 py-1 text-[11px] font-semibold text-brand-blue hover:bg-brand-blue-50"
                              >
                                <Paperclip className="h-3 w-3" />
                                <span>
                                  {attList.length > 1
                                    ? `Lampiran ${idx + 1}`
                                    : 'Lihat Lampiran'}
                                </span>
                              </a>
                            ))}
                          </div>
                        );
                      })()}
                    </div>
                  );
                })}
              </div>
            )}
          </motion.section>
        </div>
      </div>
    </DashboardLayout>
  );
};
