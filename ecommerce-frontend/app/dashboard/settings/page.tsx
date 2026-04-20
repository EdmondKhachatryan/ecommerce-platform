'use client';

import { useThemeStore } from '@/store/theme';

export default function SettingsPage() {
  const { darkMode, toggleTheme } = useThemeStore();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
            User Dashboard
          </p>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            Settings
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-2">
            Theme settings for the demo project.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Dark mode
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm">
              Toggle dark mode for the whole application.
            </p>
          </div>

          <button
            className={`px-4 py-2 rounded-xl font-medium ${
              darkMode
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
            }`}
            onClick={toggleTheme}
          >
            {darkMode ? 'Enabled' : 'Disabled'}
          </button>
        </div>
      </div>
    </div>
  );
}