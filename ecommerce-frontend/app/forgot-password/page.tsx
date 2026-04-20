'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    setMessage(`Password reset link was sent to ${email} (mock UI only).`);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
          Forgot password
        </h1>
        <p className="text-slate-600 dark:text-slate-300 mb-6">
          This is a mock forgot password UI for the assignment.
        </p>

        <div className="space-y-4">
          <input
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 rounded-xl px-4 py-3 outline-none"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            className="w-full bg-slate-900 text-white py-3 rounded-xl font-medium dark:bg-white dark:text-slate-900"
            onClick={handleSubmit}
          >
            Send reset link
          </button>

          <div className="text-sm mt-2 text-center">
            <Link href="/login" className="text-slate-600 dark:text-slate-300 hover:underline">
              Back to login
            </Link>
          </div>

          {message && <p className="text-green-600 text-sm">{message}</p>}
        </div>
      </div>
    </div>
  );
}