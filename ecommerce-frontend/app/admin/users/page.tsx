'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = async () => {
    const res = await api.get('/users');
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateRole = async (id: number, role: string) => {
    try {
      await api.patch(`/users/${id}/role`, { role });
      alert(`User role updated to ${role}`);
      fetchUsers();
    } catch (error) {
      console.error(error);
      alert('Failed to update role');
    }
  };

  const updateStatus = async (id: number, isActive: boolean) => {
    try {
      await api.patch(`/users/${id}/status`, { isActive });
      alert(`User ${isActive ? 'activated' : 'deactivated'}`);
      fetchUsers();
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
            Users
          </h1>
        </div>

        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user.id}
              className={`bg-white dark:bg-slate-900 border rounded-2xl p-5 shadow-sm ${
                user.isActive ? 'border-slate-200 dark:border-slate-800' : 'border-red-300'
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Name
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {user.name}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {user.email}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Role
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {user.role}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Status
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {user.isActive ? 'Active' : 'Inactive'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  className="bg-slate-900 text-white px-4 py-2 rounded-xl dark:bg-white dark:text-slate-900"
                  onClick={() => updateRole(user.id, 'ADMIN')}
                >
                  Make admin
                </button>

                <button
                  className="bg-slate-700 text-white px-4 py-2 rounded-xl"
                  onClick={() => updateRole(user.id, 'USER')}
                >
                  Make user
                </button>

                <button
                  className="bg-green-600 text-white px-4 py-2 rounded-xl"
                  onClick={() => updateStatus(user.id, true)}
                >
                  Activate
                </button>

                <button
                  className="bg-red-600 text-white px-4 py-2 rounded-xl"
                  onClick={() => updateStatus(user.id, false)}
                >
                  Deactivate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}