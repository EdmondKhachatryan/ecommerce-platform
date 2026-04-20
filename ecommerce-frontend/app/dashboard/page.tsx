'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type OrderItem = {
  id: number;
  quantity: number;
  price: number;
  productId: number;
};

type Order = {
  id: number;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
};

export default function DashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders');
        setOrders(res.data);
      } catch (error) {
        console.error('Failed to fetch orders', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <div className="p-10">Loading orders...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
            User Dashboard
          </p>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            My Orders
          </h1>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm">
            No orders yet
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                  <div>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">
                      Order #{order.id}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex gap-4 text-sm">
                    <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white">
                      {order.status}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      ${order.total}
                    </span>
                  </div>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="text-slate-700 dark:text-slate-300">
                      Product #{item.productId} — Qty: {item.quantity} — Price: ${item.price}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}