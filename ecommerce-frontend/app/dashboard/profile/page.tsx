'use client';

import { useAuthStore } from '@/store/auth';

export default function ProfilePage() {
  const { user } = useAuthStore();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
            User Dashboard
          </p>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            Profile
          </h1>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-3">
          <p className="text-slate-700 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-white">
              Name:
            </span>{' '}
            {user?.name ?? 'Unknown'}
          </p>

          <p className="text-slate-700 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-white">
              Email:
            </span>{' '}
            {user?.email ?? 'Unknown'}
          </p>

          <p className="text-slate-700 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-white">
              Role:
            </span>{' '}
            {user?.role ?? 'Unknown'}
          </p>
        </div>
      </div>
    </div>
  );
}