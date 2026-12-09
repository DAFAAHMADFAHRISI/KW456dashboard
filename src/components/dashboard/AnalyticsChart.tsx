import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ANALYTICS_BY_PERIOD } from '../../data/mockData';
import type { PeriodFilter } from '../../types';

const PERIOD_OPTIONS: { value: PeriodFilter; label: string }[] = [
  { value: '7d', label: '7 Hari' },
  { value: '30d', label: '30 Hari' },
  { value: '12m', label: '12 Bulan' },
];

export const AnalyticsChart: React.FC = () => {
  const [period, setPeriod] = useState<PeriodFilter>('7d');
  const dataset = ANALYTICS_BY_PERIOD[period];

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      {/* Section Header + Period Filter */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">
            Analitik Performa Sistem
          </h3>
          <p className="text-xs text-slate-500">
            Visualisasi tren aktivitas, perbandingan divisi, dan distribusi kategori
          </p>
        </div>

        <div
          className="inline-flex self-start rounded-xl border border-slate-200 bg-white p-1 shadow-xs sm:self-auto"
          role="tablist"
          aria-label="Filter periode grafik"
        >
          {PERIOD_OPTIONS.map((option) => {
            const active = period === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPeriod(option.value)}
                className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="periodFilterPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-brand-blue shadow-xs"
                  />
                )}
                <span className="relative z-10">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Row: Line Chart (2 cols) + Donut Chart (1 col) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Line Chart: Tren Aktivitas */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h4 className="font-display text-sm font-bold text-slate-900">
                Tren Aktivitas & Target
              </h4>
              <p className="text-xs text-slate-500">
                Perbandingan volume aktivitas aktual terhadap target sistem
              </p>
            </div>
            <span className="rounded-lg bg-brand-blue-50 px-2.5 py-1 text-xs font-semibold text-brand-blue">
              {PERIOD_OPTIONS.find((p) => p.value === period)?.label}
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={dataset.trend}
                margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.08)',
                    fontSize: '12px',
                  }}
                />
                <Legend
                  verticalAlign="top"
                  align="right"
                  iconType="circle"
                  wrapperStyle={{ fontSize: '12px', paddingBottom: '12px' }}
                />
                <Line
                  type="monotone"
                  dataKey="aktivitas"
                  name="Aktivitas Aktual"
                  stroke="rgb(0, 60, 119)"
                  strokeWidth={2.5}
                  dot={{ r: 3.5, fill: 'rgb(0, 60, 119)', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 5.5 }}
                  animationDuration={650}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  name="Target Harian/Periode"
                  stroke="rgb(255, 194, 23)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  animationDuration={650}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart: Distribusi Kategori */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
          <div>
            <h4 className="font-display text-sm font-bold text-slate-900">
              Distribusi Kategori
            </h4>
            <p className="text-xs text-slate-500">
              Proporsi beban kerja per unit utama
            </p>
          </div>

          <div className="relative my-2 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataset.distribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={82}
                  paddingAngle={4}
                  cornerRadius={6}
                  animationDuration={700}
                >
                  {dataset.distribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value}%`, 'Kontribusi']}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.08)',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[11px] font-medium text-slate-400">Total Unit</span>
              <span className="font-display text-xl font-bold text-slate-900">100%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            {dataset.distribution.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-2.5 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs font-medium text-slate-700">
                    {item.name}
                  </span>
                </div>
                <span className="text-xs font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Bar Chart Perbandingan Data */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h4 className="font-display text-sm font-bold text-slate-900">
              Perbandingan Operasional & Pengembangan
            </h4>
            <p className="text-xs text-slate-500">
              Volume penyelesaian tugas antara tim Operasional dan tim Pengembangan
            </p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={dataset.comparison}
              margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
              barGap={6}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
              />
              <Tooltip
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.08)',
                  fontSize: '12px',
                }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                iconType="circle"
                wrapperStyle={{ fontSize: '12px', paddingBottom: '12px' }}
              />
              <Bar
                dataKey="operasional"
                name="Operasional"
                fill="rgb(0, 60, 119)"
                radius={[6, 6, 0, 0]}
                maxBarSize={36}
                animationDuration={650}
              />
              <Bar
                dataKey="pengembangan"
                name="Pengembangan"
                fill="rgb(255, 194, 23)"
                radius={[6, 6, 0, 0]}
                maxBarSize={36}
                animationDuration={650}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.section>
  );
};
