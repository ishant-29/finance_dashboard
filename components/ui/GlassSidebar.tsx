'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Receipt, PieChart, Menu, X, Brain, Search } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/transactions', label: 'Transactions', icon: Receipt },
  { href: '/insights', label: 'Insights', icon: PieChart },
];

export function GlassSidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar, toggleCommandPalette, toggleSpendingCoach } = useUIStore();

  return (
    <>
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 240 : 64 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="fixed left-0 top-0 z-40 h-screen border-r border-white/10 bg-black/20 backdrop-blur-xl"
      >
        <div className="flex h-16 items-center justify-center px-4">
          <button
            onClick={toggleSidebar}
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="ml-3 flex-1"
            >
              <Image 
                src="/zorvynfulllogolight.png" 
                alt="Zorvyn Fintech" 
                width={140} 
                height={40}
                className="h-auto w-full max-w-[150px] object-contain"
                priority
              />
            </motion.div>
          )}
        </div>

        <nav className="p-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white',
                  isActive && 'bg-white/10 text-white'
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active-pill"
                    className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-full bg-purple-400"
                  />
                )}
                <Icon size={20} />
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-sm font-medium"
                  >
                    {item.label}
                  </motion.span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-4 left-0 right-0 px-2 space-y-2">
          <button
            onClick={toggleSpendingCoach}
            className={cn(
              'w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white',
              'bg-white/5'
            )}
          >
            <Brain size={20} />
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sm font-medium"
              >
                AI Coach
              </motion.span>
            )}
          </button>

          <button
            onClick={toggleCommandPalette}
            className={cn(
              'w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-white/50 transition-colors hover:bg-white/10 hover:text-white/70',
              'border border-white/10'
            )}
          >
            <Search size={20} />
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-sm"
              >
                <span>Search</span>
                <kbd className="text-xs px-1.5 py-0.5 rounded bg-white/10 font-mono">⌘K</kbd>
              </motion.div>
            )}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
