import React from 'react';
import { ChevronRight, Menu, Search } from 'lucide-react';

interface NavbarProps {
  onOpenMobileMenu: () => void;
  globalSearch: string;
  onGlobalSearchChange: (val: string) => void;
  activeNavLabel: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMobileMenu,
  globalSearch,
  onGlobalSearchChange,
  activeNavLabel,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Breadcrumb & Page Title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 lg:hidden"
            aria-label="Buka navigasi"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div>
            <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-xs text-slate-500 sm:flex">
              <span className="font-medium text-slate-600">KW 456</span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <span>Workspace</span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <span className="font-medium text-indigo-600">{activeNavLabel}</span>
            </nav>
            <h1 className="font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {activeNavLabel}
            </h1>
          </div>
        </div>

        {/* Right: Search */}
        <div className="flex items-center">
          <div className="relative hidden md:block">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => onGlobalSearchChange(e.target.value)}
              placeholder="Cari aktivitas atau pengguna..."
              className="h-9 w-60 rounded-xl border border-slate-200 bg-slate-50/80 pr-12 pl-9 text-sm text-slate-700 placeholder:text-slate-400 transition-all focus:w-72 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
            />
            <kbd className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
              Ctrl K
            </kbd>
          </div>
        </div>
      </div>
    </header>
  );
};
