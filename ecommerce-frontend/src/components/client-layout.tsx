'use client';

import { useEffect } from 'react';
import Navbar from '@/components/navbar';
import { useThemeStore } from '@/store/theme';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { darkMode } = useThemeStore();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white transition-colors">
      <Navbar />
      {children}
    </div>
  );
}