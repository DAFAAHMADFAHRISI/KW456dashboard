import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { SIDEBAR_NAV_ITEMS } from '../../data/mockData';

interface DashboardLayoutProps {
  children: React.ReactNode;
  globalSearch?: string;
  onGlobalSearchChange?: (val: string) => void;
  onActionFeedback?: (message: string) => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  globalSearch = '',
  onGlobalSearchChange = () => {},
  onActionFeedback = () => {},
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const currentItem =
    SIDEBAR_NAV_ITEMS.find((item) => item.href === location.pathname) ??
    SIDEBAR_NAV_ITEMS[0];

  const handleSelectNav = (id: string) => {
    const target = SIDEBAR_NAV_ITEMS.find((item) => item.id === id);
    if (target) {
      navigate(target.href);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activeNav={currentItem.id}
        onSelectNav={handleSelectNav}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onLogoutClick={() =>
          onActionFeedback('Tombol Logout hanya elemen UI pada tahap pengembangan ini.')
        }
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          onOpenMobileMenu={() => setMobileOpen(true)}
          globalSearch={globalSearch}
          onGlobalSearchChange={onGlobalSearchChange}
          activeNavLabel={currentItem.label}
          onActionFeedback={onActionFeedback}
        />

        <main className="mx-auto w-full max-w-[1480px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
};
