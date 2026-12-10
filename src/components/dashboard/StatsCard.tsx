import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  Users,
  Wallet,
} from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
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
  const isPositive = data.change >= 0;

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
      className={`group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-shadow duration-200 hover:border-brand-blue/30 hover:shadow-md ${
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

      <div className="mt-4 flex items-end justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold ${
              isPositive
                ? 'bg-brand-gold-50 text-brand-blue ring-1 ring-inset ring-brand-gold/40'
                : 'bg-rose-50 text-rose-700'
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" />
            )}
            {isPositive ? `+${data.change}%` : `${data.change}%`}
          </span>
          <span className="text-xs text-slate-500">{data.changeLabel}</span>
        </div>

        {/* Mini Sparkline */}
        <div className="h-9 w-20 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.sparkline} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
              <Area
                type="monotone"
                dataKey="value"
                stroke={accent.stroke}
                strokeWidth={2}
                fill={accent.fill}
                fillOpacity={0.6}
                isAnimationActive={true}
                animationDuration={700}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};
