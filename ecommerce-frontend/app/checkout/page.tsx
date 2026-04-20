'use client';

import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useCartStore } from '@/store/cart';
import { useAuthStore } from '@/store/auth';
import { useEffect, useState } from 'react';

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { items, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handlePlaceOrder = async () => {
    try {
      setLoading(true);
      setError('');

      const payload = {
        items: items.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      const res = await api.post('/orders', payload);

      clearCart();
      router.push(`/order-success?orderId=${res.data.id}`);
    } catch (err) {
      console.error(err);
      setError('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-10">
        <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm">
          Your cart is empty
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm"
              >
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h2>
                <p className="text-slate-600 dark:text-slate-300">
                  Price: ${item.price}
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  Quantity: {item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm h-fit">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Payment Summary
            </h2>

            <p className="text-slate-700 dark:text-slate-300 mb-6">
              <span className="font-semibold">Total:</span> ${total}
            </p>

            <button
              className="w-full bg-slate-900 text-white px-4 py-3 rounded-xl font-medium hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 disabled:opacity-60"
              onClick={handlePlaceOrder}
              disabled={loading}
            >
              {loading ? 'Placing order...' : 'Place order'}
            </button>

            {error && <p className="text-red-600 mt-4">{error}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}