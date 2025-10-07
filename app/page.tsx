'use client';

import { useState, useEffect, useMemo } from 'react';
import AppLayout from '@/components/AppLayout';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import ProductCard from '@/components/ProductCard';
import FilterSort from '@/components/FilterSort';
import Pagination from '@/components/Pagination';
import ProductDetailModal from '@/components/ProductDetailModal';
import { useToast } from '@/hooks/useToast';
import type { ShopifyProduct, Product, SortOption, FilterStatus } from '@/types/product';

const ITEMS_PER_PAGE = 12;

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filtering & Sorting
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [selectedType, setSelectedType] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  const { showToast } = useToast();

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/products');
      if (!response.ok) {
        throw new Error('فشل في تحميل المنتجات');
      }
      const data = await response.json();
      const shopifyProducts: ShopifyProduct[] = data.products || [];

      // Transform Shopify products to our Product format
      const transformedProducts: Product[] = shopifyProducts.map((product) => {
        const mainVariant = product.variants?.[0];
        const mainImage = product.images?.[0];

        // Strip HTML tags from description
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
      showToast('تم تحميل المنتجات بنجاح', 'success');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'حدث خطأ غير متوقع';
      setError(errorMessage);
      showToast(errorMessage, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Get unique product types and locations
  const productTypes = useMemo(() => {
    const types = new Set(products.map(p => p.productType).filter(Boolean));
    return Array.from(types).sort();
  }, [products]);

  const locations = useMemo(() => {
    const locs = new Set(products.map(p => p.location).filter(Boolean));
    return Array.from(locs).sort();
  }, [products]);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.title.toLowerCase().includes(query) ||
          product.sku.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter((product) => {
        if (filterStatus === 'in-stock') return product.inventory > 10;
        if (filterStatus === 'low-stock') return product.inventory > 0 && product.inventory <= 10;
        if (filterStatus === 'out-of-stock') return product.inventory === 0;
        return true;
      });
    }

    // Type filter
    if (selectedType) {
      filtered = filtered.filter(p => p.productType === selectedType);
    }

    // Location filter
    if (selectedLocation) {
      filtered = filtered.filter(p => p.location === selectedLocation);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.title.localeCompare(b.title, 'ar');
        case 'name-desc':
          return b.title.localeCompare(a.title, 'ar');
        case 'inventory-asc':
          return a.inventory - b.inventory;
        case 'inventory-desc':
          return b.inventory - a.inventory;
        case 'price-asc':
          return parseFloat(a.price) - parseFloat(b.price);
        case 'price-desc':
          return parseFloat(b.price) - parseFloat(a.price);
        case 'date-asc':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'date-desc':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

    return filtered;
  }, [products, searchQuery, filterStatus, selectedType, selectedLocation, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAndSortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredAndSortedProducts, currentPage]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterStatus, selectedType, selectedLocation, sortBy]);

  return (
    <AppLayout>
      {/* Header */}
      <Header
        title="قائمة المنتجات"
        subtitle={`${filteredAndSortedProducts.length} منتج${searchQuery ? ` من أصل ${products.length}` : ''}`}
        onRefresh={fetchProducts}
        showRefresh={true}
      />

            {/* Search Bar */}
            <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

            {/* Filters & Sort */}
            <FilterSort
              sortBy={sortBy}
              onSortChange={setSortBy}
              filterStatus={filterStatus}
              onFilterStatusChange={setFilterStatus}
              productTypes={productTypes}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              locations={locations}
              selectedLocation={selectedLocation}
              onLocationChange={setSelectedLocation}
            />

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center py-32">
                <div className="text-center space-y-4">
                  <div className="relative inline-block">
                    <div className="w-16 h-16 border-4 border-gray-300 dark:border-gray-700 border-t-primary-600 rounded-full animate-spin"></div>
                  </div>
                  <p className="font-medium" style={{ color: 'var(--foreground-secondary)' }}>جاري تحميل المنتجات...</p>
                </div>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="border-2 rounded-2xl p-6 mb-6" style={{
                background: 'var(--card-bg)',
                borderColor: '#dc2626'
              }}>
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-primary-600 font-semibold">{error}</p>
                </div>
              </div>
            )}

            {/* Products Grid */}
            {!loading && !error && (
              <>
                {paginatedProducts.length > 0 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {paginatedProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onClick={() => setSelectedProduct(product)}
                        />
                      ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        itemsPerPage={ITEMS_PER_PAGE}
                        totalItems={filteredAndSortedProducts.length}
                      />
                    )}
                  </>
                ) : (
                  <div className="text-center py-32">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full mb-6" style={{ background: 'var(--background-secondary)' }}>
                      <svg
                        className="w-12 h-12"
                        style={{ color: 'var(--foreground-secondary)' }}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--foreground)' }}>
                      لا توجد منتجات
                    </h3>
                    <p style={{ color: 'var(--foreground-secondary)' }}>
                      {searchQuery ? 'جرب البحث بكلمات مختلفة' : 'لا توجد منتجات متاحة حاليًا'}
                    </p>
                  </div>
                )}
              </>
            )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </AppLayout>
  );
}
