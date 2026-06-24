import * as React from 'react';
import { createClient } from '@/lib/supabase/server';
import { updateProfile } from '@/services/actions/profile-actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let profile = null;
  if (user) {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
    profile = data;
  }

  async function handleUpdate(formData: FormData) {
    'use server';
    await updateProfile(formData);
  }

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">الإعدادات</h1>
        <p className="text-gray-500 mt-1">إدارة إعداداتك الشخصية وملفك الشخصي</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>بيانات الملف الشخصي</CardTitle>
          <CardDescription>تحديث اسمك وعرض معلومات الحساب</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleUpdate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
              <Input
                type="email"
                value={user?.email || ''}
                disabled
                className="bg-gray-50 text-gray-500 cursor-not-allowed"
              />
              <span className="text-xs text-gray-400 mt-1 block">تحديث البريد يتم عبر إعدادات الأمان.</span>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">اسم العرض</label>
              <Input
                type="text"
                name="fullName"
                defaultValue={profile?.full_name || ''}
                placeholder="محمد أحمد"
                required
              />
            </div>
            <div className="pt-4 flex justify-end">
              <Button type="submit" className="cursor-pointer">
                حفظ التغييرات
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
