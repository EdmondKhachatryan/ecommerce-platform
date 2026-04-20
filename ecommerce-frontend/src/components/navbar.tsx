'use client';

import Link from 'next/link';
import { Moon, Sun } from 'lucide-react';
import { useAuthStore } from '@/store/auth';
import { useCartStore } from '@/store/cart';
import { useThemeStore } from '@/store/theme';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const { items } = useCartStore();
  const { darkMode, toggleTheme } = useThemeStore();

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="border-b border-slate-200 bg-white dark:bg-slate-900 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-6 flex-wrap">
          <Link
            href="/"
            className="text-xl font-bold text-slate-900 dark:text-white"
          >
            E-Store
          </Link>

          <nav className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-300 flex-wrap">
            <Link href="/" className="hover:text-slate-900 dark:hover:text-white">
              Home
            </Link>

            <Link
              href="/products"
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Products
            </Link>

            {user && (
              <>
                <Link
                  href="/cart"
                  className="hover:text-slate-900 dark:hover:text-white"
                >
                  Cart ({cartCount})
                </Link>

                <Link
                  href="/dashboard"
                  className="hover:text-slate-900 dark:hover:text-white"
                >
                  Dashboard
                </Link>

                <Link
                  href="/dashboard/profile"
                  className="hover:text-slate-900 dark:hover:text-white"
                >
                  Profile
                </Link>

                <Link
                  href="/dashboard/notifications"
                  className="hover:text-slate-900 dark:hover:text-white"
                >
                  Notifications
                </Link>

                <Link
                  href="/dashboard/addresses"
                  className="hover:text-slate-900 dark:hover:text-white"
                >
                  Addresses
                </Link>

                <Link
                  href="/dashboard/settings"
                  className="hover:text-slate-900 dark:hover:text-white"
                >
                  Settings
                </Link>
              </>
            )}

            {user?.role === 'ADMIN' && (
              <>
                <Link
                  href="/admin"
                  className="hover:text-slate-900 dark:hover:text-white"
                >
                  Admin
                </Link>

                <Link
                  href="/admin/orders"
                  className="hover:text-slate-900 dark:hover:text-white"
                >
                  Admin Orders
                </Link>

                <Link
                  href="/admin/products"
                  className="hover:text-slate-900 dark:hover:text-white"
                >
                  Admin Products
                </Link>

                <Link
                  href="/admin/users"
                  className="hover:text-slate-900 dark:hover:text-white"
                >
                  Admin Users
                </Link>
              </>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <>
              <div className="text-sm text-slate-600 dark:text-slate-300">
                <span className="font-medium text-slate-900 dark:text-white">
                  {user.name}
                </span>{' '}
                ({user.role})
              </div>

              <button
                onClick={logout}
                className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="bg-slate-100 text-slate-900 px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}