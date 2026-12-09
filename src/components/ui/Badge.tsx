import React from 'react';
import type { ActivityStatus } from '../../types';

export type BadgeVariant = 'success' | 'info' | 'warning' | 'danger' | 'neutral';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  success: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
  info: 'bg-brand-blue-50 text-brand-blue ring-1 ring-inset ring-brand-blue/25',
  warning: 'bg-brand-gold-50 text-brand-gold-text ring-1 ring-inset ring-brand-gold/50',
  danger: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20',
  neutral: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-500/20',
};

const DOT_STYLES: Record<BadgeVariant, string> = {
  success: 'bg-emerald-500',
  info: 'bg-brand-blue',
  warning: 'bg-brand-gold',
  danger: 'bg-rose-500',
  neutral: 'bg-slate-500',
};

export const STATUS_BADGE_MAP: Record<ActivityStatus, BadgeVariant> = {
  Selesai: 'success',
  Proses: 'info',
  Tertunda: 'warning',
  Dibatalkan: 'danger',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  dot = false,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${VARIANT_STYLES[variant]} ${className}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[variant]}`} />}
      {children}
    </span>
  );
};
