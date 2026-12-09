import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  FileSpreadsheet,
  FolderPlus,
  Server,
  ShieldAlert,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import {
  RECENT_UPDATES,
  SUMMARY_METRICS,
  SYSTEM_STATUS_ITEMS,
} from '../../data/mockData';
import { Badge } from '../ui/Badge';

interface QuickActionsProps {
  onAction: (label: string) => void;
}

const QUICK_ACTION_ITEMS = [
  {
    id: 'new-project',
    label: 'Proyek Baru',
    description: 'Inisiasi ruang kerja',
    icon: FolderPlus,
    color: 'bg-brand-blue-50 text-brand-blue',
  },
  {
    id: 'add-member',
    label: 'Undang Tim',
    description: 'Kelola akses anggota',
    icon: UserPlus,
    color: 'bg-brand-gold-50 text-brand-gold-text',
  },
  {
    id: 'export-report',
    label: 'Ekspor CSV',
    description: 'Unduh data periode',
    icon: FileSpreadsheet,
    color: 'bg-brand-blue-50 text-brand-blue',
  },
  {
    id: 'security-check',
    label: 'Audit Sistem',
    description: 'Pindai kepatuhan',
    icon: ShieldAlert,
    color: 'bg-brand-gold-50 text-brand-gold-text',
  },
];

export const QuickActions: React.FC<QuickActionsProps> = ({ onAction }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      {/* Quick Actions */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Quick Actions
          </h3>
          <Sparkles className="h-4 w-4 text-brand-gold-dark" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {QUICK_ACTION_ITEMS.map((action) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => onAction(action.label)}
                className="flex flex-col items-start rounded-xl border border-slate-200/70 bg-slate-50/50 p-3 text-left transition-colors hover:border-brand-blue/30 hover:bg-brand-blue-50/50"
              >
                <div
                  className={`mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg ${action.color}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold text-slate-900">
                  {action.label}
                </span>
                <span className="mt-0.5 text-[11px] text-slate-500">
                  {action.description}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Summary Information */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Ringkasan Kinerja
          </h3>
          <Activity className="h-4 w-4 text-slate-400" />
        </div>

        <div className="space-y-4">
          {SUMMARY_METRICS.map((metric) => (
            <div key={metric.label}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700">{metric.label}</span>
                <span className="font-bold text-slate-900">{metric.value}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.progress}%` }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-brand-blue"
                />
              </div>
              <p className="mt-1 text-[11px] text-slate-400">{metric.sublabel}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Updates */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
        <h3 className="font-display mb-4 text-sm font-bold text-slate-900">
          Pembaruan Terbaru
        </h3>

        <div className="space-y-3.5">
          {RECENT_UPDATES.map((update) => (
            <div
              key={update.id}
              className="rounded-xl border border-slate-100 bg-slate-50/60 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-900">
                  {update.title}
                </span>
                <Badge variant="neutral">{update.tag}</Badge>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {update.description}
              </p>
              <p className="mt-1.5 text-[11px] text-slate-400">{update.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* System Status */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Status Sistem
          </h3>
          <Server className="h-4 w-4 text-slate-400" />
        </div>

        <div className="space-y-2.5">
          {SYSTEM_STATUS_ITEMS.map((srv) => (
            <div
              key={srv.id}
              className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2.5"
            >
              <div>
                <p className="text-xs font-semibold text-slate-800">{srv.name}</p>
                <p className="text-[11px] text-slate-400">
                  Uptime {srv.uptime} • {srv.latency}
                </p>
              </div>
              <Badge
                variant={srv.status === 'Operational' ? 'success' : 'warning'}
                dot
              >
                {srv.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
