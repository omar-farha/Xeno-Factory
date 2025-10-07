export default function Footer() {
  return (
    <footer className="py-6 mt-auto" style={{ background: 'var(--background)', borderTop: '1px solid var(--border-color)' }}>
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
              نظام إدارة مخزون XENO
            </span>
          </div>
          <p className="text-sm" style={{ color: 'var(--foreground-secondary)' }}>
            مدعوم بـ <span className="font-semibold text-primary-600">Shopify</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
