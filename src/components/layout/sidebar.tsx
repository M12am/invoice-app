import * as React from 'react';
import Link from 'next/link';

export function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-6 flex flex-col justify-between">
      <div className="space-y-6">
        <div className="text-xl font-bold tracking-wider px-2 text-blue-400">فواتيري</div>
        <nav className="space-y-1 pt-4">
          <Link
            href="/"
            className="flex items-center px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
          >
            لوحة التحكم
          </Link>
          <Link
            href="/invoices"
            className="flex items-center px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
          >
            الفواتير
          </Link>
          <Link
            href="/profile"
            className="flex items-center px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
          >
            الإعدادات
          </Link>
        </nav>
      </div>
      <div className="pt-4 border-t border-gray-800 text-xs text-gray-500 px-2">
        نظام الفواتير الإلكترونية v1.0
      </div>
    </aside>
  );
}
