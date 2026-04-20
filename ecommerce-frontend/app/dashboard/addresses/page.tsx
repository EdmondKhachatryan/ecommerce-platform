export default function AddressesPage() {
  const addresses = [
    {
      id: 1,
      title: 'Home',
      address: 'Yerevan, Hakob Hakobyan 3',
    },
    {
      id: 2,
      title: 'Office',
      address: 'Abovyan, Armenia',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
            User Dashboard
          </p>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            Addresses
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-2">
            Mock saved addresses UI.
          </p>
        </div>

        <div className="space-y-4">
          {addresses.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-300">
                {item.address}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}