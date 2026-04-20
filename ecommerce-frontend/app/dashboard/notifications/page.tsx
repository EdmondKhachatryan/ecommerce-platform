export default function NotificationsPage() {
  const notifications = [
    'Order #1 status updated to PAID',
    'Welcome to your dashboard',
    'Your last order was placed successfully',
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
            User Dashboard
          </p>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            Notifications
          </h1>
        </div>

        <div className="space-y-4">
          {notifications.map((note, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm text-slate-700 dark:text-slate-300"
            >
              {note}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}