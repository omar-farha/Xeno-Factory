'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Product } from '@/types/product';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: 'rgba(0, 0, 0, 0.7)' }}
      onClick={handleBackdropClick}
    >
      <div
        className="rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        style={{ background: 'var(--card-bg)' }}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6" style={{ background: 'var(--card-bg)', borderBottom: '1px solid var(--border-color)' }}>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--foreground)' }}>
            تفاصيل المنتج
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-colors hover:bg-primary-500/10"
          >
            <svg className="w-6 h-6" style={{ color: 'var(--foreground)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div>
            <div className="relative w-full h-96 rounded-xl overflow-hidden" style={{ background: 'var(--background-secondary)' }}>
              {product.images.length > 0 ? (
                <>
                  <Image
                    src={product.images[currentImageIndex].src}
                    alt={product.title}
                    fill
                    className="object-contain p-4"
                  />
                  {product.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </>
                  )}
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center" style={{ color: 'var(--foreground-secondary)' }}>
                  <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto">
                {product.images.map((img, idx) => (
                  <button
                    key={img.id}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                      idx === currentImageIndex ? 'border-primary-600' : 'border-transparent'
                    }`}
                    style={{ background: 'var(--background-secondary)' }}
                  >
                    <Image src={img.src} alt={product.title} fill className="object-contain p-1" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>
                {product.title}
              </h3>
              <p className="text-3xl font-bold text-primary-600">
                {parseFloat(product.price).toFixed(2)} EGP
              </p>
            </div>

            <div className="space-y-4">
              {/* SKU */}
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--background-secondary)' }}>
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                </svg>
                <span className="font-medium" style={{ color: 'var(--foreground-secondary)' }}>SKU:</span>
                <span className="font-bold" style={{ color: 'var(--foreground)' }}>{product.sku || 'غير متوفر'}</span>
              </div>

              {/* Inventory */}
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--background-secondary)' }}>
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <span className="font-medium" style={{ color: 'var(--foreground-secondary)' }}>المخزون:</span>
                <span className={`font-bold ${
                  product.inventory > 10 ? 'text-emerald-500' : product.inventory > 0 ? 'text-amber-500' : 'text-rose-500'
                }`}>
                  {product.inventory} قطعة
                </span>
              </div>

              {/* Location */}
              {product.location && (
                <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--background-secondary)' }}>
                  <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="font-medium" style={{ color: 'var(--foreground-secondary)' }}>الموقع:</span>
                  <span className="font-bold" style={{ color: 'var(--foreground)' }}>{product.location}</span>
                </div>
              )}

              {/* Product Type */}
              {product.productType && (
                <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--background-secondary)' }}>
                  <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  <span className="font-medium" style={{ color: 'var(--foreground-secondary)' }}>النوع:</span>
                  <span className="font-bold" style={{ color: 'var(--foreground)' }}>{product.productType}</span>
                </div>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <div>
                <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--foreground)' }}>الوصف</h4>
                <p className="leading-relaxed" style={{ color: 'var(--foreground-secondary)' }}>
                  {product.description}
                </p>
              </div>
            )}

            {/* Tags */}
            {product.tags.length > 0 && (
              <div>
                <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--foreground)' }}>الوسوم</h4>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-sm font-medium"
                      style={{ background: 'var(--background-secondary)', color: 'var(--foreground)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Variants */}
            {product.variants.length > 1 && (
              <div>
                <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--foreground)' }}>المتغيرات</h4>
                <div className="space-y-2">
                  {product.variants.map((variant) => (
                    <div
                      key={variant.id}
                      className="flex items-center justify-between p-3 rounded-lg"
                      style={{ background: 'var(--background-secondary)' }}
                    >
                      <span className="font-medium" style={{ color: 'var(--foreground)' }}>{variant.title}</span>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-primary-600">{parseFloat(variant.price).toFixed(2)} EGP</span>
                        <span className={`font-bold ${
                          variant.inventory_quantity > 10 ? 'text-emerald-500' : variant.inventory_quantity > 0 ? 'text-amber-500' : 'text-rose-500'
                        }`}>
                          {variant.inventory_quantity}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Dates */}
            <div className="text-sm space-y-1" style={{ color: 'var(--foreground-secondary)' }}>
              <p>تاريخ الإضافة: {new Date(product.createdAt).toLocaleDateString('ar-EG')}</p>
              <p>آخر تحديث: {new Date(product.updatedAt).toLocaleDateString('ar-EG')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
