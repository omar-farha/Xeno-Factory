'use client';

import { useState } from 'react';
import type { SortOption, FilterStatus } from '@/types/product';

interface FilterSortProps {
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  filterStatus: FilterStatus;
  onFilterStatusChange: (status: FilterStatus) => void;
  productTypes: string[];
  selectedType: string;
  onTypeChange: (type: string) => void;
  locations: string[];
  selectedLocation: string;
  onLocationChange: (location: string) => void;
}

export default function FilterSort({
  sortBy,
  onSortChange,
  filterStatus,
  onFilterStatusChange,
  productTypes,
  selectedType,
  onTypeChange,
  locations,
  selectedLocation,
  onLocationChange,
}: FilterSortProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Count active filters
  const activeFiltersCount = [
    filterStatus !== 'all',
    selectedType !== '',
    selectedLocation !== '',
  ].filter(Boolean).length;

  return (
    <div className="mb-6 relative">
      {/* Filter Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 w-full sm:w-auto"
        style={{
          background: 'var(--background-secondary)',
          color: 'var(--foreground)',
          border: '1px solid var(--border-color)'
        }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        <span>الفلاتر والترتيب</span>
        {activeFiltersCount > 0 && (
          <span className="px-2 py-0.5 bg-primary-600 text-white text-xs rounded-full">
            {activeFiltersCount}
          </span>
        )}
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Filters Panel */}
      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <div
            className="fixed inset-0 z-10 sm:hidden"
            onClick={() => setIsOpen(false)}
          />

          <div
            className="absolute top-full right-0 left-0 sm:right-0 sm:left-auto sm:min-w-[500px] mt-2 p-4 rounded-xl shadow-lg z-20 grid grid-cols-1 gap-3"
            style={{
              background: 'var(--background)',
              border: '1px solid var(--border-color)'
            }}
          >
            {/* Sort Dropdown */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground-secondary)' }}>
                الترتيب حسب
              </label>
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="px-4 py-2.5 rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-600 cursor-pointer w-full"
                style={{
                  background: 'var(--input-bg)',
                  color: 'var(--foreground)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <option value="name-asc">الاسم (أ - ي)</option>
                <option value="name-desc">الاسم (ي - أ)</option>
                <option value="inventory-desc">الأكثر مخزونًا</option>
                <option value="inventory-asc">الأقل مخزونًا</option>
                <option value="price-asc">السعر (من الأقل)</option>
                <option value="price-desc">السعر (من الأعلى)</option>
                <option value="date-desc">الأحدث</option>
                <option value="date-asc">الأقدم</option>
              </select>
            </div>

            {/* Stock Status Filter */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground-secondary)' }}>
                حالة المخزون
              </label>
              <select
                value={filterStatus}
                onChange={(e) => onFilterStatusChange(e.target.value as FilterStatus)}
                className="px-4 py-2.5 rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-600 cursor-pointer w-full"
                style={{
                  background: 'var(--input-bg)',
                  color: 'var(--foreground)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <option value="all">جميع المنتجات</option>
                <option value="in-stock">متوفر في المخزون</option>
                <option value="low-stock">مخزون منخفض</option>
                <option value="out-of-stock">نفذ من المخزون</option>
              </select>
            </div>

            {/* Product Type Filter */}
            {productTypes.length > 0 && (
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground-secondary)' }}>
                  نوع المنتج
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => onTypeChange(e.target.value)}
                  className="px-4 py-2.5 rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-600 cursor-pointer w-full"
                  style={{
                    background: 'var(--input-bg)',
                    color: 'var(--foreground)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <option value="">جميع الأنواع</option>
                  {productTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Location Filter */}
            {locations.length > 0 && (
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground-secondary)' }}>
                  الموقع
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => onLocationChange(e.target.value)}
                  className="px-4 py-2.5 rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-600 cursor-pointer w-full"
                  style={{
                    background: 'var(--input-bg)',
                    color: 'var(--foreground)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <option value="">جميع المواقع</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Clear Filters Button */}
            {activeFiltersCount > 0 && (
              <button
                onClick={() => {
                  onFilterStatusChange('all');
                  onTypeChange('');
                  onLocationChange('');
                }}
                className="px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:bg-red-500/10 text-red-500 border border-red-500/20"
              >
                مسح جميع الفلاتر
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
