'use client';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function SearchBar({ searchQuery, onSearchChange }: SearchBarProps) {
  return (
    <div className="mb-8">
      <div className="relative group">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="ابحث عن منتج بالاسم أو رمز SKU..."
          className="relative w-full px-6 py-4 pr-14 rounded-xl transition-all duration-200 text-base focus:outline-none focus:ring-2 focus:ring-primary-600"
          style={{
            background: 'var(--input-bg)',
            color: 'var(--foreground)',
            border: '1px solid var(--border-color)'
          }}
        />
        <div className="absolute left-5 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg
            className="w-6 h-6"
            style={{ color: 'var(--foreground-secondary)' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-5 top-1/2 transform -translate-y-1/2 p-1 rounded-full transition-colors"
            style={{
              color: 'var(--foreground-secondary)',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--background-secondary)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
