"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/hooks/useSidebar";

export default function Sidebar() {
  const pathname = usePathname();
  const { isOpen, closeSidebar } = useSidebar();

  const navItems = [
    {
      name: "المنتجات",
      href: "/",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          />
        </svg>
      ),
    },
    {
      name: "لوحة التحكم",
      href: "/dashboard",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-50
          w-72 h-screen flex flex-col overflow-y-auto
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
        style={{
          background: "var(--sidebar-bg)",
          borderLeft: "1px solid var(--border-color)",
        }}
      >
        {/* Close button for mobile */}
        <div className="lg:hidden flex justify-end p-4">
          <button
            onClick={closeSidebar}
            className="p-2 rounded-lg transition-colors"
            style={{ background: "var(--background-secondary)" }}
          >
            <svg
              className="w-6 h-6"
              style={{ color: "var(--foreground)" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Header */}
        <div
          className="p-6"
          style={{ borderBottom: "1px solid var(--border-color)" }}
        >
          <div className="text-center">
            <div className="inline-flex items-center justify-center mb-3 relative w-40 h-40 mx-auto">
              <Image
                src="/xeno-logo.png"
                alt="XENO Logo"
                fill
                className="object-contain"
              />
            </div>
            <p
              className="text-xs mt-1"
              style={{ color: "var(--foreground-secondary)" }}
            >
              نظام إدارة المخزون
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-6 space-y-2 flex-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeSidebar}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-lg font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-primary-600 text-white"
                    : "hover:bg-primary-600/10"
                }`}
                style={
                  !isActive
                    ? {
                        background: "var(--background-secondary)",
                        color: "var(--foreground)",
                        border: "1px solid var(--border-color)",
                      }
                    : {}
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Info Card */}
        <div className="p-6">
          <div
            className="p-4 rounded-xl"
            style={{
              background: "var(--background-secondary)",
              border: "1px solid var(--border-color)",
            }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent-600 rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <p
                  className="text-xs font-medium"
                  style={{ color: "var(--foreground-secondary)" }}
                >
                  الحالة
                </p>
                <p className="text-sm font-bold text-accent-600">
                  متصل بـ Shopify
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className="p-6"
          style={{
            borderTop: "1px solid var(--border-color)",
            background: "var(--background-secondary)",
          }}
        >
          <div className="text-center">
            <p
              className="text-xs"
              style={{ color: "var(--foreground-secondary)" }}
            >
              © 2025 XENO Factory
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
