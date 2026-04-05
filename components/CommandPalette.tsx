'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Fuse from 'fuse.js';
import { useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  List, 
  TrendingUp, 
  Plus, 
  Download, 
  Moon, 
  Shield, 
  Filter, 
  X,
  Search
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useRoleStore } from '@/store/useRoleStore';
import { useFilterStore } from '@/store/useFilterStore';
import { useUIStore } from '@/store/useUIStore';

interface Command {
  id: string;
  label: string;
  description?: string;
  icon: React.ComponentType<{ className?: string }>;
  shortcut?: string;
  action: () => void;
  category: 'navigate' | 'action' | 'filter' | 'role';
}

export function CommandPalette() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { setRole } = useRoleStore();
  const { type, setType, resetFilters } = useFilterStore();
  const { commandPaletteOpen, closeCommandPalette, openModal } = useUIStore();
  
  const [search, setSearch] = useState('');

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  const exportToCSV = useCallback(() => {
    console.log('Exporting CSV...');
    closeCommandPalette();
  }, [closeCommandPalette]);

  const commands: Command[] = useMemo(() => [
    { 
      id: 'nav-dashboard', 
      label: 'Go to Dashboard', 
      icon: LayoutDashboard, 
      category: 'navigate', 
      action: () => { router.push('/'); closeCommandPalette(); } 
    },
    { 
      id: 'nav-transactions', 
      label: 'Go to Transactions', 
      icon: List, 
      category: 'navigate', 
      action: () => { router.push('/transactions'); closeCommandPalette(); } 
    },
    { 
      id: 'nav-insights', 
      label: 'Go to Insights', 
      icon: TrendingUp, 
      category: 'navigate', 
      action: () => { router.push('/insights'); closeCommandPalette(); } 
    },
    { 
      id: 'add-transaction', 
      label: 'Add Transaction', 
      icon: Plus, 
      category: 'action', 
      shortcut: 'N',
      action: () => { openModal('add'); closeCommandPalette(); } 
    },
    { 
      id: 'export-csv', 
      label: 'Export CSV', 
      icon: Download, 
      category: 'action', 
      action: exportToCSV 
    },
    { 
      id: 'toggle-dark', 
      label: 'Toggle Dark Mode', 
      icon: Moon, 
      category: 'action', 
      shortcut: 'D',
      action: toggleTheme 
    },
    { 
      id: 'role-admin', 
      label: 'Switch to Admin', 
      icon: Shield, 
      category: 'role', 
      action: () => { setRole('admin'); closeCommandPalette(); } 
    },
    { 
      id: 'role-editor', 
      label: 'Switch to Editor', 
      icon: Shield, 
      category: 'role', 
      action: () => { setRole('editor'); closeCommandPalette(); } 
    },
    { 
      id: 'role-viewer', 
      label: 'Switch to Viewer', 
      icon: Shield, 
      category: 'role', 
      action: () => { setRole('viewer'); closeCommandPalette(); } 
    },
    { 
      id: 'filter-income', 
      label: 'Filter: Income only', 
      icon: Filter, 
      category: 'filter', 
      action: () => { setType('income'); closeCommandPalette(); } 
    },
    { 
      id: 'filter-expenses', 
      label: 'Filter: Expenses only', 
      icon: Filter, 
      category: 'filter', 
      action: () => { setType('expense'); closeCommandPalette(); } 
    },
    { 
      id: 'clear-filters', 
      label: 'Clear all filters', 
      icon: X, 
      category: 'filter', 
      action: () => { resetFilters(); closeCommandPalette(); } 
    },
  ], [router, closeCommandPalette, toggleTheme, setRole, setType, resetFilters, exportToCSV, openModal]);

  const fuse = useMemo(() => new Fuse(commands, { keys: ['label', 'description'], threshold: 0.3 }), [commands]);

  const results = useMemo(() => {
    if (!search) return commands;
    return fuse.search(search).map(r => r.item);
  }, [search, fuse, commands]);

  const groupedResults = useMemo(() => {
    const groups: Record<string, Command[]> = {
      navigate: [],
      action: [],
      filter: [],
      role: [],
    };
    results.forEach(cmd => {
      groups[cmd.category].push(cmd);
    });
    return groups;
  }, [results]);

  useEffect(() => {
    if (commandPaletteOpen) {
      setSearch('');
    }
  }, [commandPaletteOpen]);

  if (!commandPaletteOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/60 backdrop-blur-md"
        onClick={closeCommandPalette}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-xl glass-card p-4"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center gap-3 pb-4 border-b border-[var(--glass-border)]">
            <Search className="w-5 h-5 text-[var(--accent-purple)]" />
            <input
              type="text"
              placeholder="Search commands..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              autoFocus
              className="flex-1 bg-transparent text-lg outline-none placeholder:text-white/40"
            />
            <button onClick={closeCommandPalette} className="p-1 hover:bg-white/10 rounded">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-h-[50vh] overflow-y-auto py-2">
            {Object.entries(groupedResults).map(([category, cmds]) => (
              cmds.length > 0 && (
                <div key={category} className="mb-3">
                  <div className="text-xs font-medium text-white/40 uppercase tracking-wider px-2 mb-2">
                    {category}
                  </div>
                  {cmds.map(cmd => (
                    <button
                      key={cmd.id}
                      onClick={cmd.action}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-left"
                    >
                      <cmd.icon className="w-4 h-4 text-[var(--accent-purple)]" />
                      <span className="flex-1">{cmd.label}</span>
                      {cmd.shortcut && (
                        <kbd className="text-xs px-2 py-1 rounded bg-white/10 font-mono">
                          {cmd.shortcut}
                        </kbd>
                      )}
                    </button>
                  ))}
                </div>
              )
            ))}
          </div>

          <div className="pt-3 border-t border-[var(--glass-border)] text-xs text-white/40 flex justify-between">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}