import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Archive,
  BookOpen,
  ClipboardList,
  ExternalLink,
  Hand,
  LayoutDashboard,
  LogIn,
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
import { useAuth } from '../../context/AuthContext';
import { SIDEBAR_NAV_ITEMS } from '../../data/mockData';
import type { UserRole } from '../../types';

const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Admin',
  tim_1: 'Tim 1',
  tim_2: 'Tim 2',
  tim_3: 'Tim 3',
  tim_4: 'Tim 4',
};

interface SidebarProps {
  activeNav: string;
  onSelectNav: (id: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  'digitasi-otomatis': ScanLine,
  'monitoring-peserta': MonitorCheck,
  'geotag-tm3': MapPin,
  klasteria: Network,
  'swaploatting-otomatis': RefreshCw,
  'dokumentasi-magang': BookOpen,
  'animasi-tangan': Hand,
  'arsip-digital': Archive,
  peminjaman: ClipboardList,
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeNav,
  onSelectNav,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  const navigate = useNavigate();
  const { user, profile, logout } = useAuth();
  const roleLabel = profile?.role ? ROLE_LABELS[profile.role] : 'Akun';

  const renderSidebarContent = (isMobile: boolean) => {
    const isCollapsed = !isMobile && collapsed;

    return (
      <div className="flex h-full flex-col bg-brand-blue text-blue-100/90 select-none">
        {/* Brand Header */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-white/15 px-4 ${
            isCollapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <img
              src="/logo-atr-bpn.jpg"
              alt="Logo Monitoring Kinerja"
              className="h-9 w-9 shrink-0 rounded-full object-cover shadow-md ring-2 ring-brand-gold/80"
            />
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.18 }}
                className="min-w-0"
              >
                <div className="font-display text-sm font-bold tracking-tight text-white leading-tight">
                  Monitoring Kinerja
                </div>
                <div className="text-[11px] font-semibold text-brand-gold">
                  Enterprise Suite
                </div>
              </motion.div>
            )}
          </div>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-lg p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-brand-gold"
              aria-label="Tutup menu"
            >
              <X className="h-5 w-5" />
            </button>
          ) : (
            !isCollapsed && (
              <button
                type="button"
                onClick={onToggleCollapse}
                className="rounded-lg p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-brand-gold"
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
          <div className="flex justify-center border-b border-white/15 py-2.5">
            <button
              type="button"
              onClick={onToggleCollapse}
              className="rounded-lg p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-brand-gold"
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
            <div className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-brand-gold/80 uppercase">
              Menu Utama
            </div>
          )}

          <nav className="space-y-1" aria-label="Navigasi Utama">
            {SIDEBAR_NAV_ITEMS.map((item) => {
              const Icon = NAV_ICONS[item.id] ?? LayoutDashboard;
              const isActive = activeNav === item.id;

              if (item.external) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      if (isMobile) onCloseMobile();
                    }}
                    title={isCollapsed ? item.label : undefined}
                    className={`group relative flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-brand-gold ${
                      isCollapsed ? 'justify-center' : 'justify-between'
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-3 text-left">
                      <Icon className="h-[18px] w-[18px] shrink-0 text-white/70 transition-transform duration-150 group-hover:scale-105 group-hover:text-brand-gold" />
                      {!isCollapsed && (
                        <span className="leading-snug">{item.label}</span>
                      )}
                    </span>
                    {!isCollapsed && (
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-white/50 transition-colors group-hover:text-brand-gold" />
                    )}
                  </a>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectNav(item.id);
                    if (isMobile) onCloseMobile();
                  }}
                  title={isCollapsed ? item.label : undefined}
                  className={`group relative flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isCollapsed ? 'justify-center' : 'justify-between'
                  } ${
                    isActive
                      ? 'text-brand-blue'
                      : 'text-white/80 hover:bg-white/10 hover:text-brand-gold'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId={isMobile ? 'activeNavMobile' : 'activeNavDesktop'}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-brand-gold shadow-sm shadow-black/20"
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-3 text-left">
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 transition-transform duration-150 group-hover:scale-105 ${
                        isActive ? 'text-brand-blue' : 'text-white/70 group-hover:text-brand-gold'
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
                          ? 'bg-brand-blue text-brand-gold'
                          : 'bg-white/15 text-white'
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

        {/* Bottom-Left Login / Account Section */}
        <div className="shrink-0 border-t border-white/10 p-3">
          {user ? (
            <div
              className={`flex items-center rounded-xl border border-brand-gold/30 bg-brand-blue-dark/80 p-2 ${
                isCollapsed ? 'flex-col gap-2' : 'justify-between gap-2'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  navigate('/input-data');
                  if (isMobile) onCloseMobile();
                }}
                title="Buka halaman input data tim"
                className={`flex min-w-0 items-center gap-2 text-left transition-opacity hover:opacity-90 ${
                  isCollapsed ? 'justify-center' : 'flex-1'
                }`}
              >
                <span className="shrink-0 rounded-md bg-brand-gold px-2 py-0.5 text-[10px] font-bold text-brand-blue uppercase">
                  {roleLabel}
                </span>
                {!isCollapsed && (
                  <span className="truncate text-xs font-medium text-white">
                    {profile?.full_name ?? user.email}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  void logout();
                  if (isMobile) onCloseMobile();
                  navigate('/');
                }}
                title="Keluar akun"
                aria-label="Keluar akun"
                className="shrink-0 rounded-lg p-1.5 text-brand-gold transition-colors hover:bg-white/10"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                navigate('/login');
                if (isMobile) onCloseMobile();
              }}
              title={isCollapsed ? 'Login' : 'Masuk akun Tim atau Admin'}
              aria-label="Masuk akun"
              className={`flex w-full items-center justify-center gap-2 rounded-xl border border-brand-gold/60 bg-brand-gold px-3 py-2.5 text-xs font-bold text-brand-blue shadow-xs transition-colors hover:bg-brand-gold-dark`}
            >
              <LogIn className="h-4 w-4 shrink-0" />
              {!isCollapsed && <span>Login</span>}
            </button>
          )}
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
        className="hidden h-screen shrink-0 border-r border-brand-blue-dark lg:sticky lg:top-0 lg:block"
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
