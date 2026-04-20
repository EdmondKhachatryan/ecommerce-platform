import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Next.js E-Commerce Demo
            </p>

            <h1 className="text-5xl font-bold text-slate-900 dark:text-white leading-tight mb-6">
              Modern storefront with dashboard and admin panel
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-8">
              A complete demo project with product catalog, cart, checkout,
              user orders, and admin order management.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="bg-slate-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              >
                Browse products
              </Link>

              <Link
                href="/login"
                className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white px-6 py-3 rounded-xl font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white px-6 py-3 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                Register
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-6">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                  Catalog
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  Products
                </p>
              </div>

              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-6">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                  Checkout
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  Orders
                </p>
              </div>

              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-6">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                  User Area
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  Dashboard
                </p>
              </div>

              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-6">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                  Back Office
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  Admin
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}