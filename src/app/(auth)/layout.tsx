import * as React from 'react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl border border-gray-200 shadow-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-blue-600 tracking-wider">فواتيري</h1>
          <p className="text-sm text-gray-500 mt-1">إدارة فواتيرك وعملائك بسهولة</p>
        </div>
        {children}
      </div>
    </div>
  );
}
