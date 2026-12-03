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
    bg: 'bg-indigo-50',
    text: 'text-indigo-600',
    stroke: '#4f46e5',
    fill: '#e0e7ff',
  },
  sky: {
    bg: 'bg-sky-50',
    text: 'text-sky-600',
    stroke: '#0284c7',
    fill: '#e0f2fe',
  },
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    stroke: '#059669',
    fill: '#d1fae5',
  },
  amber: {
    bg: 'bg-amber-50',
    text: 'text-amber-600',
    stroke: '#d97706',
    fill: '#fef3c7',
  },
};

export const StatsCard: React.FC<StatsCardProps> = ({ data, index }) => {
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
      className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-shadow duration-200 hover:border-slate-300/80 hover:shadow-md"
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
                ? 'bg-emerald-50 text-emerald-700'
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
