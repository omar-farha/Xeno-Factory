'use client';

import { ReactNode } from 'react';
import Sidebar from './Sidebar';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen" style={{ background: 'var(--background)' }}>
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <main className="flex-1 p-8" style={{ background: 'var(--background)' }}>
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Sidebar - Always mounted, doesn't reload */}
      <Sidebar />
    </div>
  );
}
