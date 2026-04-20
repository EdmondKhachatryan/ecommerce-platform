'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useCartStore } from '@/store/cart';
import { useAuthStore } from '@/store/auth';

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

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();

  const { addToCart, items } = useCartStore();
  const { user } = useAuthStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (error) {
        console.error('Failed to fetch product', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return <div className="p-10">Loading product...</div>;
  }

  if (!product) {
    return <div className="p-10">Product not found</div>;
  }

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <Link
          href="/products"
          className="inline-block mb-6 text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
        >
          ← Back to products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="h-[420px] rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              {product.imageUrl ? 'Product image' : 'No image'}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
              {product.category?.name}
            </p>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              {product.title}
            </h1>

            <p className="text-slate-600 dark:text-slate-300 mb-6 leading-7">
              {product.description}
            </p>

            <div className="space-y-3 text-slate-700 dark:text-slate-300 mb-8">
              <p>
                <span className="font-semibold">Price:</span> ${product.price}
              </p>
              <p>
                <span className="font-semibold">Stock:</span> {product.stock}
              </p>
              <p>
                <span className="font-semibold">Rating:</span> {product.rating}
              </p>
              <p>
                <span className="font-semibold">Cart items:</span> {cartCount}
              </p>
            </div>

            <button
              className="bg-slate-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              onClick={() => {
                if (!user) {
                  router.push('/login');
                  return;
                }

                addToCart({
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  quantity: 1,
                });

                alert('Added to cart');
              }}
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}