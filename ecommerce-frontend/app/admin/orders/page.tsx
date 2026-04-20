'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type Order = {
  id: number;
  total: number;
  status: string;
  user: {
    id: number;
    email: string;
  };
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  const fetchOrders = async () => {
    const res = await api.get('/orders/all');
    setOrders(res.data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id: number, status: string) => {
    try {
      await api.patch(`/orders/${id}/status`, { status });
      alert(`Order #${id} updated to ${status}`);
      fetchOrders();
    } catch (error) {
      console.error(error);
      alert('Failed to update status');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
            Admin Panel
          </p>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            Orders Management
          </h1>
        </div>

        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order.id}
              className={`bg-white dark:bg-slate-900 border rounded-2xl p-6 shadow-sm ${
                order.status === 'DELIVERED'
                  ? 'border-green-400'
                  : order.status === 'CANCELLED'
                  ? 'border-red-400'
                  : order.status === 'SHIPPED'
                  ? 'border-blue-400'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Order ID
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {order.id}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    User
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {order.user.email}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Total
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    ${order.total}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Status
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {order.status}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
                  onClick={() => updateStatus(order.id, 'SHIPPED')}
                >
                  Mark as shipped
                </button>

                <button
                  className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700"
                  onClick={() => updateStatus(order.id, 'DELIVERED')}
                >
                  Mark as delivered
                </button>

                <button
                  className="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700"
                  onClick={() => updateStatus(order.id, 'CANCELLED')}
                >
                  Cancel order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}