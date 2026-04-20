'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type Category = {
  id: number;
  name: string;
};

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  imageUrl?: string;
  categoryId: number;
  category: Category;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/products');
        setProducts(res.data);
      } catch (error) {
        console.error('Failed to fetch products', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div className="p-10">Loading products...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
              Store
            </p>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
              Products
            </h1>
            <p className="text-slate-600 dark:text-slate-300 mt-2">
              Explore the catalog of products available in the store.
            </p>
          </div>

          <Link
            href="/cart"
            className="bg-slate-900 text-white px-5 py-3 rounded-xl font-medium hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            Go to cart
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-slate-600 dark:text-slate-300">
            No products available yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
              >
                <div className="mb-4 h-44 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 text-sm">
                  {product.imageUrl ? 'Product image' : 'No image'}
                </div>

                <div className="mb-3">
                  <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
                    {product.category?.name}
                  </p>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {product.title}
                  </h2>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-3">
                  {product.description}
                </p>

                <div className="space-y-1 mb-5 text-sm text-slate-700 dark:text-slate-300">
                  <p>
                    <span className="font-medium">Price:</span> ${product.price}
                  </p>
                  <p>
                    <span className="font-medium">Stock:</span> {product.stock}
                  </p>
                  <p>
                    <span className="font-medium">Rating:</span> {product.rating}
                  </p>
                </div>

                <Link
                  href={`/products/${product.id}`}
                  className="inline-block w-full text-center bg-slate-900 text-white py-3 rounded-xl font-medium hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  View details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}