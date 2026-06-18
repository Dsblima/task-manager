import type { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';

export function AppShell({ children }: { readonly children?: ReactNode }): JSX.Element {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-shell__main">
        <TopNav />
        <main className="app-shell__content">{children ?? <Outlet />}</main>
      </div>
    </div>
  );
}

