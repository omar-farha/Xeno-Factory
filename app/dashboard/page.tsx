'use client';

import { useState, useEffect, useMemo } from 'react';
import AppLayout from '@/components/AppLayout';
import Header from '@/components/Header';
import type { ShopifyProduct, Product } from '@/types/product';

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('فشل في تحميل المنتجات');

        const data = await response.json();
        const shopifyProducts: ShopifyProduct[] = data.products || [];

        const transformedProducts: Product[] = shopifyProducts.map((product) => {
          const mainVariant = product.variants?.[0];
          const mainImage = product.images?.[0];
          const description = product.body_html
            ? product.body_html.replace(/<[^>]*>/g, '').substring(0, 150)
            : '';

          return {
            id: product.id,
            title: product.title,
            description,
            sku: mainVariant?.sku || '',
            inventory: mainVariant?.inventory_quantity || 0,
            location: product.vendor || '',
            image: mainImage?.src || '',
            price: mainVariant?.price || '0',
            productType: product.product_type || '',
            tags: product.tags ? product.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
            variants: product.variants || [],
            images: product.images || [],
            updatedAt: product.updated_at,
            createdAt: product.created_at,
          };
        });

        setProducts(transformedProducts);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Calculate metrics
  const metrics = useMemo(() => {
    const totalProducts = products.length;
    const totalInventory = products.reduce((sum, p) => sum + p.inventory, 0);
    const totalValue = products.reduce((sum, p) => sum + (p.inventory * parseFloat(p.price)), 0);
    const inStock = products.filter(p => p.inventory > 10).length;
    const lowStock = products.filter(p => p.inventory > 0 && p.inventory <= 10).length;
    const outOfStock = products.filter(p => p.inventory === 0).length;

    // Products by category
    const byCategory: { [key: string]: number } = {};
    products.forEach(p => {
      if (p.productType) {
        byCategory[p.productType] = (byCategory[p.productType] || 0) + 1;
      }
    });

    // Most/Least stocked
    const sorted = [...products].sort((a, b) => b.inventory - a.inventory);
    const mostStocked = sorted.slice(0, 5);
    const leastStocked = sorted.slice(-5).reverse();

    return {
      totalProducts,
      totalInventory,
      totalValue,
      inStock,
      lowStock,
      outOfStock,
      byCategory,
      mostStocked,
      leastStocked,
    };
  }, [products]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--background)' }}>
        <div className="w-16 h-16 border-4 border-gray-300 dark:border-gray-700 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <AppLayout>
      {/* Header */}
      <Header
        title="لوحة التحكم"
        subtitle="نظرة عامة على المخزون والإحصائيات"
      />

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="p-6 rounded-xl" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium" style={{ color: 'var(--foreground-secondary)' }}>إجمالي المنتجات</span>
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold" style={{ color: 'var(--foreground)' }}>{metrics.totalProducts}</p>
          </div>

          <div className="p-6 rounded-xl" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium" style={{ color: 'var(--foreground-secondary)' }}>إجمالي المخزون</span>
              <div className="w-10 h-10 bg-accent-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold" style={{ color: 'var(--foreground)' }}>{metrics.totalInventory}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--foreground-secondary)' }}>قطعة</p>
          </div>

          <div className="p-6 rounded-xl" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium" style={{ color: 'var(--foreground-secondary)' }}>قيمة المخزون</span>
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold" style={{ color: 'var(--foreground)' }}>{metrics.totalValue.toFixed(2)}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--foreground-secondary)' }}>EGP</p>
          </div>

          <div className="p-6 rounded-xl" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium" style={{ color: 'var(--foreground-secondary)' }}>مخزون منخفض</span>
              <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-amber-600">{metrics.lowStock}</p>
          </div>
        </div>

        {/* Stock Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <div className="p-6 rounded-xl" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <h3 className="font-bold text-lg mb-4" style={{ color: 'var(--foreground)' }}>حالة المخزون</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span style={{ color: 'var(--foreground-secondary)' }}>متوفر</span>
                </span>
                <span className="font-bold" style={{ color: 'var(--foreground)' }}>{metrics.inStock}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <span style={{ color: 'var(--foreground-secondary)' }}>منخفض</span>
                </span>
                <span className="font-bold" style={{ color: 'var(--foreground)' }}>{metrics.lowStock}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <span style={{ color: 'var(--foreground-secondary)' }}>نفذ</span>
                </span>
                <span className="font-bold" style={{ color: 'var(--foreground)' }}>{metrics.outOfStock}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 p-6 rounded-xl" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <h3 className="font-bold text-lg mb-4" style={{ color: 'var(--foreground)' }}>المنتجات حسب الفئة</h3>
            <div className="space-y-3">
              {Object.entries(metrics.byCategory).map(([category, count]) => (
                <div key={category}>
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ color: 'var(--foreground)' }}>{category || 'غير محدد'}</span>
                    <span className="font-bold" style={{ color: 'var(--foreground)' }}>{count}</span>
                  </div>
                  <div className="w-full h-2 rounded-full" style={{ background: 'var(--background-secondary)' }}>
                    <div
                      className="h-full rounded-full bg-primary-600"
                      style={{ width: `${(count / metrics.totalProducts) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top/Bottom Products */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <h3 className="font-bold text-lg mb-4" style={{ color: 'var(--foreground)' }}>الأكثر مخزونًا</h3>
            <div className="space-y-3">
              {metrics.mostStocked.map((product, idx) => (
                <div key={product.id} className="flex items-center justify-between p-3 rounded-lg" style={{ background: 'var(--background-secondary)' }}>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-primary-600">#{idx + 1}</span>
                    <span className="font-medium" style={{ color: 'var(--foreground)' }}>{product.title}</span>
                  </div>
                  <span className="font-bold text-emerald-600">{product.inventory}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-xl" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <h3 className="font-bold text-lg mb-4" style={{ color: 'var(--foreground)' }}>الأقل مخزونًا</h3>
            <div className="space-y-3">
              {metrics.leastStocked.map((product, idx) => (
                <div key={product.id} className="flex items-center justify-between p-3 rounded-lg" style={{ background: 'var(--background-secondary)' }}>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-primary-600">#{idx + 1}</span>
                    <span className="font-medium" style={{ color: 'var(--foreground)' }}>{product.title}</span>
                  </div>
                  <span className={`font-bold ${product.inventory === 0 ? 'text-rose-600' : 'text-amber-600'}`}>
                    {product.inventory}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
    </AppLayout>
  );
}
