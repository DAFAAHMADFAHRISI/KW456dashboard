import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  LogOut,
  MapPin,
  MonitorCheck,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  ScanLine,
  X,
} from 'lucide-react';
import { CURRENT_USER, SIDEBAR_NAV_ITEMS } from '../../data/mockData';

interface SidebarProps {
  activeNav: string;
  onSelectNav: (id: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onLogoutClick: () => void;
}

const NAV_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  'digitasi-otomatis': ScanLine,
  'monitoring-peserta': MonitorCheck,
  'geotag-tm3': MapPin,
  klasteria: Network,
  'swaploatting-otomatis': RefreshCw,
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeNav,
  onSelectNav,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onLogoutClick,
}) => {
  const renderSidebarContent = (isMobile: boolean) => {
    const isCollapsed = !isMobile && collapsed;

    return (
      <div className="flex h-full flex-col bg-slate-900 text-slate-300 select-none">
        {/* Brand Header */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-slate-800/80 px-4 ${
            isCollapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-md shadow-indigo-500/25">
              <span className="font-display text-sm font-bold tracking-tight">KW</span>
            </div>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.18 }}
                className="min-w-0"
              >
                <div className="font-display text-base font-bold tracking-tight text-white">
                  KW 456
                </div>
                <div className="text-[11px] font-medium text-slate-400">
                  Enterprise Suite
                </div>
              </motion.div>
            )}
          </div>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              aria-label="Tutup menu"
            >
              <X className="h-5 w-5" />
            </button>
          ) : (
            !isCollapsed && (
              <button
                type="button"
                onClick={onToggleCollapse}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                title="Perkecil sidebar"
                aria-label="Perkecil sidebar"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            )
          )}
        </div>

        {/* Expand button when collapsed */}
        {isCollapsed && (
          <div className="flex justify-center border-b border-slate-800/60 py-2.5">
            <button
              type="button"
              onClick={onToggleCollapse}
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              title="Perluas sidebar"
              aria-label="Perluas sidebar"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Navigation Menu */}
        <div className="flex-1 overflow-y-auto px-3 py-4">
          {!isCollapsed && (
            <div className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Menu Utama
            </div>
          )}

          <nav className="space-y-1" aria-label="Navigasi Utama">
            {SIDEBAR_NAV_ITEMS.map((item) => {
              const Icon = NAV_ICONS[item.id] ?? LayoutDashboard;
              const isActive = activeNav === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectNav(item.id);
                    if (isMobile) onCloseMobile();
                  }}
                  title={isCollapsed ? item.label : undefined}
                  className={`group relative flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isCollapsed ? 'justify-center' : 'justify-between'
                  } ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId={isMobile ? 'activeNavMobile' : 'activeNavDesktop'}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-indigo-600/95 shadow-sm shadow-indigo-900/40"
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-3 text-left">
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover:scale-105 ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                      }`}
                    />
                    {!isCollapsed && (
                      <span className="leading-snug">{item.label}</span>
                    )}
                  </span>

                  {!isCollapsed && item.badge && (
                    <span
                      className={`relative z-10 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Profile & Logout */}
        <div className="shrink-0 border-t border-slate-800/80 p-3">
          <div
            className={`flex items-center gap-3 rounded-xl bg-slate-800/50 p-2.5 ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${CURRENT_USER.avatarColor} text-xs font-bold text-white shadow-xs`}
            >
              {CURRENT_USER.initials}
            </div>
            {!isCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  {CURRENT_USER.name}
                </p>
                <p className="truncate text-xs text-slate-400">{CURRENT_USER.role}</p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onLogoutClick}
            title={isCollapsed ? 'Keluar' : undefined}
            className={`mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-400 ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 80 : 260 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="hidden h-screen shrink-0 border-r border-slate-800 lg:sticky lg:top-0 lg:block"
      >
        {renderSidebarContent(false)}
      </motion.aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 h-full w-72 max-w-[85vw] shadow-2xl"
            >
              {renderSidebarContent(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
