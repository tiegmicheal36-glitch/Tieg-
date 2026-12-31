import { Bell, BookOpen, House, Radio, Users, type LucideIcon } from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import type { User } from '../services/api';
import { Brand } from './Brand';

const tabs: { to: string; label: string; icon: LucideIcon }[] = [
  { to: '/', label: 'Home', icon: House },
  { to: '/learn', label: 'Learn', icon: BookOpen },
  { to: '/community', label: 'Community', icon: Users },
  { to: '/broadcast', label: 'Broadcast', icon: Radio },
  { to: '/profile', label: 'Profile', icon: Users },
];

export function AppShell({ user, onSignOut }: { user: User; onSignOut: () => void }) {
  const location = useLocation();
  const initials = user.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="app-frame">
      <header className="app-header">
        <Brand compact />
        <NavLink className="header-avatar" to="/notifications" aria-label="Open notifications">
          <Bell size={19} /><span className="notification-dot" />
        </NavLink>
      </header>
      <main className="screen-content" key={location.pathname}>
        <Outlet context={{ user, onSignOut, initials }} />
      </main>
      <nav className="bottom-nav" aria-label="Main navigation">
        {tabs.map(({ to, label, icon: Icon }) => {
          const active = to === '/' ? location.pathname === '/' : location.pathname === to || (to === '/learn' && location.pathname.startsWith('/module/'));
          return (
            <NavLink key={to} to={to} className={`bottom-tab ${active ? 'active' : ''}`} aria-current={active ? 'page' : undefined}>
              <Icon size={21} strokeWidth={active ? 2.3 : 1.8} />
              <span>{label}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="sr-only" aria-hidden="true">{initials}</div>
    </div>
  );
}
