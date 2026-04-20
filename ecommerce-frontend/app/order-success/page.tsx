'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 shadow-sm text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto mb-6 text-2xl">
          ✓
        </div>

        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
          Order placed successfully
        </h1>

        <p className="text-slate-600 dark:text-slate-300 mb-6">
          Your order has been created successfully.
        </p>

        <p className="text-slate-800 dark:text-white font-medium mb-8">
          Order ID: {orderId}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/dashboard"
            className="bg-slate-900 text-white px-5 py-3 rounded-xl font-medium dark:bg-white dark:text-slate-900"
          >
            Go to dashboard
          </Link>

          <Link
            href="/products"
            className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white px-5 py-3 rounded-xl font-medium"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}