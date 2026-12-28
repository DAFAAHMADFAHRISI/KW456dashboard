import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronRight,
  ExternalLink,
  Layers,
  Menu,
  NotebookText,
  X,
} from 'lucide-react';
import { DASHBOARD_LAYOUT_NOTES, SIDEBAR_NAV_ITEMS } from '../../data/mockData';

interface NavbarProps {
  onOpenMobileMenu: () => void;
  activeNavLabel: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMobileMenu,
  activeNavLabel,
}) => {
  const [isNotesOpen, setIsNotesOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-brand-blue/15 bg-white/95 backdrop-blur-md">
        <div className="flex h-14 items-center justify-between gap-3 px-3.5 sm:h-16 sm:gap-4 sm:px-6 lg:px-8">
          {/* Left: Mobile Menu + Page Title */}
          <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="shrink-0 rounded-xl border border-slate-200 bg-white p-2 text-brand-blue transition-colors hover:bg-brand-blue-50 lg:hidden"
              aria-label="Buka navigasi"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div>
              <nav
                aria-label="Breadcrumb"
                className="hidden items-center gap-1.5 text-xs text-slate-500 sm:flex"
              >
                <span className="font-semibold text-brand-blue">Monitoring Kinerja</span>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                <span>Workspace</span>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                <span className="font-semibold text-brand-blue">
                  {activeNavLabel}
                </span>
              </nav>
              <h1 className="font-display text-lg font-bold tracking-tight text-brand-blue sm:text-xl">
                {activeNavLabel}
              </h1>
            </div>
          </div>

          {/* Right: Notepad Penjelasan Aplikasi */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => setIsNotesOpen(true)}
              title="Penjelasan Aplikasi & Layout"
              aria-label="Buka catatan penjelasan aplikasi"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-blue/20 bg-brand-blue-50/70 px-2.5 py-2 text-xs font-semibold text-brand-blue transition-all hover:border-brand-gold hover:bg-brand-gold-50 sm:px-3 sm:text-sm"
            >
              <NotebookText className="h-4 w-4 shrink-0 text-brand-blue" />
              <span className="hidden sm:inline">Catatan Aplikasi</span>
            </button>
          </div>
        </div>
      </header>

      {/* Modal Penjelasan Aplikasi & Layout */}
      <AnimatePresence>
        {isNotesOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNotesOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[85vh]"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-blue text-brand-gold sm:h-10 sm:w-10">
                    <NotebookText className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-sm font-bold text-slate-900 sm:text-base">
                      Catatan Aplikasi &amp; Menu Utama
                    </h2>
                    <p className="text-xs text-slate-500">
                      Daftar aplikasi yang dibuat beserta fungsi setiap layout pada Monitoring Kinerja Dashboard
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsNotesOpen(false)}
                  className="shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Tutup catatan"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="space-y-5 overflow-y-auto px-4 py-4 sm:space-y-6 sm:px-6 sm:py-5">
                {/* Daftar Aplikasi / Menu Utama */}
                <section>
                  <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    Aplikasi &amp; Menu Utama
                  </h3>
                  <div className="space-y-2.5">
                    {SIDEBAR_NAV_ITEMS.map((item, idx) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition-colors hover:border-slate-300/80 hover:bg-white"
                      >
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                          <div className="flex min-w-0 flex-wrap items-center gap-2">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-blue text-[11px] font-bold text-brand-gold">
                              {idx + 1}
                            </span>
                            <span className="font-display text-sm font-bold text-slate-900">
                              {item.label}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                item.external
                                  ? 'bg-brand-gold-50 text-brand-gold-text'
                                  : 'bg-brand-blue-50 text-brand-blue'
                              }`}
                            >
                              {item.external ? 'Aplikasi Web' : 'Menu Utama'}
                            </span>
                          </div>

                          {item.external && (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1 self-start text-xs font-semibold text-brand-blue hover:text-brand-blue-light sm:self-auto"
                            >
                              Buka
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        {item.description && (
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Penjelasan Layout Dashboard */}
                <section>
                  <h3 className="mb-3 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    <Layers className="h-3.5 w-3.5 text-slate-400" />
                    Struktur Layout Dashboard
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {DASHBOARD_LAYOUT_NOTES.map((section) => (
                      <div
                        key={section.title}
                        className="rounded-xl border border-slate-200/80 bg-white p-3.5"
                      >
                        <div className="text-xs font-bold text-slate-800">
                          {section.title}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {section.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end border-t border-slate-100 bg-slate-50/60 px-4 py-3 sm:px-6">
                <button
                  type="button"
                  onClick={() => setIsNotesOpen(false)}
                  className="rounded-xl bg-brand-blue px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-blue-light"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
