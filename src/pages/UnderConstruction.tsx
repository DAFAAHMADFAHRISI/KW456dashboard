import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Construction, Globe, Smartphone } from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Badge } from '../components/ui/Badge';
import { SIDEBAR_NAV_ITEMS } from '../data/mockData';

export const UnderConstruction: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentApp = SIDEBAR_NAV_ITEMS.find(
    (item) => item.href === location.pathname
  );

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex min-h-[calc(100dvh-10rem)] items-center justify-center"
      >
        <div className="w-full max-w-lg rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-xs sm:p-10">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gold-50 text-brand-gold-text ring-1 ring-brand-gold/50 sm:h-16 sm:w-16">
            <Construction className="h-7 w-7 sm:h-8 sm:w-8" />
          </div>

          <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
            <Badge variant="warning" dot>
              Dalam Pengerjaan
            </Badge>
            {currentApp?.platform && (
              <Badge variant="info">
                <span className="inline-flex items-center gap-1">
                  {currentApp.platform === 'Mobile' ? (
                    <Smartphone className="h-3 w-3" />
                  ) : (
                    <Globe className="h-3 w-3" />
                  )}
                  {currentApp.platform}
                </span>
              </Badge>
            )}
          </div>

          <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
            {currentApp?.label ?? 'Modul Aplikasi'}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Halaman ini masih dalam tahap pengerjaan dan pengembangan.
            {currentApp?.description ? ` ${currentApp.description}` : ''}
          </p>

          <div className="mt-7 flex justify-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-blue-light"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Dashboard
            </motion.button>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
};
