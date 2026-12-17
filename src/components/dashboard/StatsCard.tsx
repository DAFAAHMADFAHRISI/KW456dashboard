import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Briefcase,
  Users,
  Wallet,
} from 'lucide-react';
import type { StatCardData } from '../../types';

interface StatsCardProps {
  data: StatCardData;
  index: number;
  onClick?: () => void;
}

const ICONS = {
  wallet: Wallet,
  users: Users,
  briefcase: Briefcase,
  activity: Activity,
};

const ACCENT_MAP: Record<
  StatCardData['accentColor'],
  { bg: string; text: string; stroke: string; fill: string }
> = {
  indigo: {
    bg: 'bg-brand-blue-50',
    text: 'text-brand-blue',
    stroke: 'rgb(0, 60, 119)',
    fill: 'rgb(214, 228, 243)',
  },
  sky: {
    bg: 'bg-brand-blue-50',
    text: 'text-brand-blue',
    stroke: 'rgb(0, 60, 119)',
    fill: 'rgb(214, 228, 243)',
  },
  emerald: {
    bg: 'bg-brand-gold-50',
    text: 'text-brand-gold-text',
    stroke: 'rgb(255, 194, 23)',
    fill: 'rgb(255, 238, 184)',
  },
  amber: {
    bg: 'bg-brand-gold-50',
    text: 'text-brand-gold-text',
    stroke: 'rgb(255, 194, 23)',
    fill: 'rgb(255, 238, 184)',
  },
};

export const StatsCard: React.FC<StatsCardProps> = ({ data, index, onClick }) => {
  const Icon = ICONS[data.iconName];
  const accent = ACCENT_MAP[data.accentColor];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -3 }}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={`group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition-shadow duration-200 hover:border-brand-blue/30 hover:shadow-md sm:p-5 ${
        onClick ? 'cursor-pointer focus:ring-2 focus:ring-brand-blue/30 focus:outline-none' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-slate-500">
            {data.title}
          </p>
          <p className="font-display mt-1.5 text-2xl font-bold tracking-tight text-slate-900">
            {data.value}
          </p>
        </div>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accent.bg} ${accent.text} transition-transform duration-200 group-hover:scale-105`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="text-xs text-slate-500">{data.changeLabel}</span>
      </div>
    </motion.div>
  );
};
