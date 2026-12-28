import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured, signInWithEmail } from '../lib/supabase';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading, refreshProfile } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user) {
      navigate('/input-data', { replace: true });
    }
  }, [loading, user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!isSupabaseConfigured) {
      setErrorMsg(
        'Konfigurasi Supabase belum terpasang. Pastikan VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY sudah diisi di .env atau Netlify.'
      );
      return;
    }

    setSubmitting(true);
    try {
      await signInWithEmail(email.trim(), password);
      await refreshProfile();
      navigate('/input-data', { replace: true });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Gagal masuk. Periksa kembali email dan kata sandi.';
      setErrorMsg(
        message.includes('Invalid login credentials')
          ? 'Email atau kata sandi salah.'
          : message
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-slate-50 px-4 py-6 sm:py-10">
      <div className="mb-4 w-full max-w-md">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-blue transition-colors hover:border-brand-blue/30 hover:bg-brand-blue-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Dashboard</span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-brand-blue/20 bg-white shadow-xl"
      >
        {/* Header Biru Tua (#003C77) & Kuning Emas (#FFC217) */}
        <div className="bg-brand-blue px-5 py-5 text-white sm:px-6 sm:py-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gold text-brand-blue shadow-sm sm:h-11 sm:w-11">
              <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-brand-gold/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-brand-gold uppercase">
                Monitoring Kinerja • ATR/BPN Sampang
              </span>
              <h1 className="font-display mt-1 text-base font-bold text-white sm:text-lg">
                Login Input Data Tim
              </h1>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-white/80">
            Masuk menggunakan akun tim atau admin untuk mengisi dan mengelola data kegiatan sesuai tim masing-masing.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5 sm:px-6 sm:py-6">
          {errorMsg && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Email Akun
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-brand-blue/60" />
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3.5 pl-9 text-sm text-slate-900 transition-colors focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Kata Sandi
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-brand-blue/60" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-10 pl-9 text-sm text-slate-900 transition-colors focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-brand-blue"
                aria-label={showPassword ? 'Sembunyikan sandi' : 'Lihat sandi'}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-brand-gold/40 bg-brand-gold-50 px-3.5 py-2.5 text-[11px] leading-relaxed text-brand-blue">
            <strong>Hak Akses:</strong> Akun <strong>Admin</strong> dapat mengakses seluruh data Tim 1–4, sedangkan akun <strong>Tim 1–4</strong> hanya mengisi &amp; mengakses data timnya sendiri.
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-4 py-2.5 text-sm font-bold text-brand-gold shadow-xs transition-colors hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogIn className="h-4 w-4" />
            <span>{submitting ? 'Memproses...' : 'Masuk ke Halaman Input Tim'}</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
};
