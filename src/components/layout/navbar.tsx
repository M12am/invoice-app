import * as React from 'react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  onLogout?: () => Promise<void>;
  userEmail?: string;
}

export function Navbar({ onLogout, userEmail }: NavbarProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm">
      <div className="text-gray-500 font-medium text-sm">
        مرحباً بك{userEmail ? `، ${userEmail}` : ''}
      </div>
      <div className="flex items-center space-x-4">
        {onLogout && (
          <Button variant="ghost" size="sm" onClick={onLogout} className="text-gray-600 hover:text-gray-900 cursor-pointer">
            تسجيل الخروج
          </Button>
        )}
      </div>
    </header>
  );
}
