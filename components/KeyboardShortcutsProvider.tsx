'use client';

import { useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useRoleStore } from '@/store/useRoleStore';
import { useUIStore } from '@/store/useUIStore';

export function KeyboardShortcutsProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { role } = useRoleStore();
  const { openModal, toggleCommandPalette, commandPaletteOpen, closeCommandPalette } = useUIStore();

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
      return;
    }

    const isMac = typeof navigator !== 'undefined' && navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const cmdKey = isMac ? e.metaKey : e.ctrlKey;

    if (cmdKey && e.key === 'k') {
      e.preventDefault();
      toggleCommandPalette();
      return;
    }

    if (e.key === '?' && !cmdKey) {
      e.preventDefault();
      toggleCommandPalette();
      return;
    }

    if (e.key === 'Escape') {
      if (commandPaletteOpen) {
        closeCommandPalette();
      }
      return;
    }

    if (e.key === 'd' && !cmdKey) {
      e.preventDefault();
      setTheme(theme === 'dark' ? 'light' : 'dark');
      return;
    }

    if (e.key === 'n' && !cmdKey) {
      e.preventDefault();
      openModal('add');
      return;
    }

    if (e.key === '1') {
      router.push('/');
      return;
    }
    if (e.key === '2') {
      router.push('/transactions');
      return;
    }
    if (e.key === '3') {
      router.push('/insights');
      return;
    }
  }, [router, theme, setTheme, role, openModal, toggleCommandPalette, commandPaletteOpen, closeCommandPalette]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return <>{children}</>;
}