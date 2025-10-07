import Image from 'next/image';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <div
      onClick={onClick}
      className="group rounded-xl overflow-hidden transition-all duration-200 hover:scale-[1.02] cursor-pointer"
      style={{
        background: 'var(--card-bg)',
      }}
    >
      {/* Product Image */}
      <div className="relative w-full h-56 overflow-hidden" style={{ background: 'var(--background-secondary)' }}>
        {product.image ? (
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-4"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ color: 'var(--foreground-secondary)' }}>
            <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        {/* Inventory Badge */}
        <div className="absolute top-3 left-3">
          <div className={`px-3 py-1.5 rounded-full text-xs font-bold ${
            product.inventory > 10
              ? 'bg-emerald-500 text-white'
              : product.inventory > 0
              ? 'bg-amber-500 text-white'
              : 'bg-rose-500 text-white'
          }`}>
            {product.inventory > 0 ? `${product.inventory} متوفر` : 'نفذت الكمية'}
          </div>
        </div>

        {/* View Details Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <div className="flex flex-col items-center gap-2 text-white">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="font-semibold text-sm">عرض التفاصيل</span>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 space-y-3">
        {/* Title */}
        <h3 className="font-bold text-lg line-clamp-2 min-h-[3.5rem]" style={{ color: 'var(--foreground)' }}>
          {product.title}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-primary-600">
            {parseFloat(product.price).toFixed(2)}
          </span>
          <span className="text-sm font-medium" style={{ color: 'var(--foreground-secondary)' }}>
            EGP
          </span>
        </div>

        {/* SKU */}
        <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: 'var(--background-secondary)' }}>
          <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
          </svg>
          <span className="text-xs font-medium" style={{ color: 'var(--foreground-secondary)' }}>SKU:</span>
          <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{product.sku || 'غير متوفر'}</span>
        </div>

        {/* Description */}
        {product.description && (
          <p className="text-sm line-clamp-2 leading-relaxed" style={{ color: 'var(--foreground-secondary)' }}>
            {product.description}
          </p>
        )}

        {/* Footer: Location & Product Type */}
        <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid var(--border-color)' }}>
          {product.location && (
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-xs" style={{ color: 'var(--foreground-secondary)' }}>{product.location}</span>
            </div>
          )}
          {product.productType && (
            <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'var(--background-secondary)', color: 'var(--foreground-secondary)' }}>
              {product.productType}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
