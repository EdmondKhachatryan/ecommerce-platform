'use client';

import Link from 'next/link';
import { useState } from 'react';
import { api } from '@/lib/api';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleRegister = async () => {
    try {
      setLoading(true);
      setMessage('');
      setError('');

      await api.post('/auth/register', {
        name,
        email,
        password,
      });

      setMessage('Registration successful. Redirecting to login...');

      setTimeout(() => {
        window.location.href = '/login';
      }, 1500);
    } catch (err) {
      console.error(err);
      setError('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-8">
        <div className="mb-8">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
            E-Commerce Platform
          </p>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Create account
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-2">
            Register to continue to the store.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
              Name
            </label>
            <input
              className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-600"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
              Email
            </label>
            <input
              className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-600"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
              Password
            </label>
            <input
              className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-600"
              placeholder="Enter your password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            className="w-full bg-slate-900 text-white py-3 rounded-xl font-medium hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 disabled:opacity-60"
            onClick={handleRegister}
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Register'}
          </button>

          <div className="text-sm mt-2 text-center">
            <Link href="/login" className="text-slate-600 dark:text-slate-300 hover:underline">
              Already have an account? Login
            </Link>
          </div>

          {message && <p className="text-sm text-green-600">{message}</p>}
          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}