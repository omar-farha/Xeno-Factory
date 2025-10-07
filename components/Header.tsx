'use client';

import { useTheme } from '@/hooks/useTheme';
import { useSidebar } from '@/hooks/useSidebar';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onRefresh?: () => void;
  showRefresh?: boolean;
}

export default function Header({ title, subtitle, onRefresh, showRefresh = false }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { toggleSidebar } = useSidebar();

  return (
    <div className="mb-10">
      {/* Mobile: Buttons at top left */}
      <div className="sm:hidden fixed top-4 left-4 z-30 flex items-center gap-2">
        {showRefresh && onRefresh && (
          <button
            onClick={onRefresh}
            className="p-3 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg transition-all duration-200 group"
            aria-label="تحديث"
          >
            <svg className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        )}

        <button
          onClick={toggleTheme}
          className="p-3 rounded-full shadow-lg transition-all duration-200"
          style={{
            background: 'var(--background-secondary)',
            color: 'var(--foreground)',
            border: '1px solid var(--border-color)'
          }}
          aria-label={theme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح'}
        >
          {theme === 'light' ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
        </button>
      </div>

      {/* Header Content */}
      <div className="flex items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 rounded-lg transition-colors flex-shrink-0"
            style={{ background: 'var(--background-secondary)' }}
            aria-label="Toggle sidebar"
          >
            <svg className="w-6 h-6" style={{ color: 'var(--foreground)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1" style={{ color: 'var(--foreground)' }}>
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm" style={{ color: 'var(--foreground-secondary)' }}>
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Desktop: Actions on the right */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Refresh Button */}
          {showRefresh && onRefresh && (
            <button
              onClick={onRefresh}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-all duration-200 group"
            >
              <svg className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>تحديث</span>
            </button>
          )}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-5 py-2.5 font-semibold rounded-lg transition-all duration-200"
            style={{
              background: 'var(--background-secondary)',
              color: 'var(--foreground)',
              border: '1px solid var(--border-color)'
            }}
          >
            {theme === 'light' ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
                <span>الوضع الداكن</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span>الوضع الفاتح</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
