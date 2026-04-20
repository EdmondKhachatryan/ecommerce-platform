'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart';
import { useAuthStore } from '@/store/auth';

export default function CartPage() {
  const { items, removeFromCart, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const router = useRouter();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">
          Your Cart
        </h1>

        {items.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm">
            <p className="text-slate-600 dark:text-slate-300 mb-4">
              Your cart is empty.
            </p>
            <Link
              href="/products"
              className="inline-block bg-slate-900 text-white px-5 py-3 rounded-xl font-medium dark:bg-white dark:text-slate-900"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between"
                >
                  <div>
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

                  <button
                    className="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm h-fit">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                Order Summary
              </h2>

              <p className="text-slate-700 dark:text-slate-300 mb-6">
                <span className="font-semibold">Total:</span> ${total}
              </p>

              <div className="space-y-3">
                <button
                  className="w-full bg-slate-900 text-white px-4 py-3 rounded-xl font-medium hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                  onClick={clearCart}
                >
                  Clear cart
                </button>

                <button
                  className="block text-center w-full bg-green-600 text-white px-4 py-3 rounded-xl font-medium hover:bg-green-700"
                  onClick={() => {
                    if (!user) {
                      router.push('/login');
                      return;
                    }

                    router.push('/checkout');
                  }}
                >
                  Go to checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}