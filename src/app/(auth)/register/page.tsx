'use client';

import * as React from 'react';
import Link from 'next/link';
import { signup } from '@/services/actions/auth-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function RegisterPage() {
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await signup(formData);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">إنشاء حساب</h2>
        <p className="text-sm text-gray-500 mt-1">ابدأ بإدارة فواتيرك اليوم</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-200">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
          <Input type="text" name="fullName" required placeholder="محمد أحمد" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
          <Input type="email" name="email" required placeholder="name@example.com" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
          <Input type="password" name="password" required placeholder="••••••••" />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'جارٍ إنشاء الحساب...' : 'إنشاء حساب'}
        </Button>
      </form>

      <div className="text-center text-sm text-gray-500">
        لديك حساب بالفعل؟{' '}
        <Link href="/login" className="text-blue-600 font-semibold hover:underline">
          تسجيل الدخول
        </Link>
      </div>
    </div>
  );
}
