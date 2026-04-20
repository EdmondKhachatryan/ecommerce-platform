export default function AdminHomePage() {
  const cards = [
    { title: 'Products', value: '1+' },
    { title: 'Orders', value: '1+' },
    { title: 'Users', value: '1+' },
    { title: 'Revenue', value: '$1998+' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
            Admin Panel
          </p>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-2">
            Simple KPI overview for the assignment demo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm"
            >
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                {card.title}
              </p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">
                {card.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}