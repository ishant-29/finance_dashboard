'use client';

import { useUIStore } from '@/store/useUIStore';
import { cn } from '@/lib/utils';

export function MainContent({ children }: { children: React.ReactNode }) {
  const { sidebarOpen } = useUIStore();

  return (
    <main
      className={cn(
        'transition-all duration-300 ease-in-out',
        sidebarOpen ? 'pl-[240px]' : 'pl-16'
      )}
    >
      <div className="min-h-screen p-6">
        {children}
      </div>
    </main>
  );
}
