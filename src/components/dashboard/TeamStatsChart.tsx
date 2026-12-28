import React from 'react';
import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { INTERNSHIP_PERIOD, TEAM_PROGRESS } from '../../data/mockData';
import type { TeamProgressItem } from '../../types';

const TEAM_COLORS = [
  'rgb(0, 60, 119)',
  'rgb(255, 194, 23)',
  'rgb(26, 92, 158)',
  'rgb(219, 160, 0)',
  'rgb(0, 42, 84)',
];

const TEAM_LABEL_COLORS = [
  '#ffffff',
  '#0f172a',
  '#ffffff',
  '#0f172a',
  '#ffffff',
];

interface TeamStatsChartProps {
  teams?: TeamProgressItem[];
}

export const TeamStatsChart: React.FC<TeamStatsChartProps> = ({
  teams = TEAM_PROGRESS,
}) => {
  const barData = teams.map((team) => ({
    name: team.teamNumber,
    fullName: team.name,
    selesai: team.uploadedCount,
    target: team.totalTasks,
  }));

  const pieData = teams.map((team, idx) => ({
    name: `${team.teamNumber} (${team.name})`,
    shortName: team.teamNumber,
    teamIndexLabel: team.teamNumber.replace(/\D/g, '') || String(idx + 1),
    value: team.uploadedCount,
    color: TEAM_COLORS[idx % TEAM_COLORS.length],
    labelColor: TEAM_LABEL_COLORS[idx % TEAM_LABEL_COLORS.length],
  }));

  const totalUploaded = teams.reduce((sum, t) => sum + t.uploadedCount, 0);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3"
    >
      {/* Bar Chart: Capaian Upload vs Target per Tim */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-6 lg:col-span-2">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:mb-5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <h3 className="font-display text-base font-bold text-slate-900">
              Statistik Pengumpulan &amp; Target Tim
            </h3>
            <p className="text-xs text-slate-500">
              Perbandingan pengumpulan terhadap target tugas per 2 minggu ({INTERNSHIP_PERIOD.label})
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2 self-start sm:self-auto">
            <span className="rounded-lg bg-brand-blue-50 px-2.5 py-1 text-xs font-semibold text-brand-blue">
              {teams.length} Tim Utama
            </span>
          </div>
        </div>

        <div className="animate-bar-wave h-60 w-full sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
              barGap={6}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 11 }}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 11 }}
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
                dataKey="selesai"
                name="Sudah Upload"
                fill="rgb(0, 60, 119)"
                radius={[6, 6, 0, 0]}
                maxBarSize={36}
                animationDuration={650}
              />
              <Bar
                dataKey="target"
                name="Target Tugas"
                fill="rgb(255, 194, 23)"
                radius={[6, 6, 0, 0]}
                maxBarSize={36}
                animationDuration={650}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Donut Chart: Kontribusi Pengumpulan per Tim */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-6">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">
            Distribusi Pengumpulan
          </h3>
          <p className="text-xs text-slate-500">
            Proporsi pengumpulan dari total {teams.length} tim
          </p>
        </div>

        <div className="relative my-2 h-56 w-full sm:h-60">
          <div className="animate-spin-slow h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={46}
                outerRadius={76}
                paddingAngle={4}
                cornerRadius={6}
                animationDuration={700}
                labelLine={false}
                label={({
                  cx,
                  cy,
                  midAngle,
                  innerRadius,
                  outerRadius,
                  index,
                  value,
                }) => {
                  if (!value) return null;
                  const item = pieData[index ?? 0];
                  if (!item) return null;
                  const radian = Math.PI / 180;
                  const radius = (Number(innerRadius) + Number(outerRadius)) / 2;
                  const x =
                    Number(cx) + radius * Math.cos(-(midAngle ?? 0) * radian);
                  const y =
                    Number(cy) + radius * Math.sin(-(midAngle ?? 0) * radian);
                  return (
                    <text
                      x={x}
                      y={y}
                      fill={item.labelColor}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={12}
                      fontWeight={700}
                      pointerEvents="none"
                    >
                      {item.teamIndexLabel}
                    </text>
                  );
                }}
              >
                {pieData.map((entry) => (
                  <Cell key={entry.shortName} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`${value} pengumpulan`, 'Total Upload']}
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
          </div>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[11px] font-medium text-slate-400">Total Upload</span>
            <span className="font-display text-xl font-bold text-slate-900">
              {totalUploaded}
            </span>
          </div>
        </div>

        <div className="space-y-1.5 pt-2">
          {pieData.map((item) => (
            <div
              key={item.shortName}
              className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-1.5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate text-xs font-medium text-slate-700">
                  {item.name}
                </span>
              </div>
              <span className="shrink-0 text-xs font-bold text-slate-900">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
