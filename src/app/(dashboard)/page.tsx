import * as React from 'react';
import Link from 'next/link';
import { getDashboardStats, getInvoices } from '@/services/queries/invoice-queries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { InvoiceTable } from '@/components/invoice/invoice-table';

export default async function DashboardPage() {
  const stats = await getDashboardStats();
  const invoices = await getInvoices();
  const recentInvoices = invoices.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">لوحة التحكم</h1>
          <p className="text-gray-500 mt-1">نظرة عامة على الفواتير وأنشطة العملاء</p>
        </div>
        <Link href="/invoices/new">
          <Button className="cursor-pointer">إنشاء فاتورة</Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">إجمالي الإيرادات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              ${stats.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-gray-500 mt-1">عبر جميع الفواتير</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">الفواتير المدفوعة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.paidCount}</div>
            <p className="text-xs text-gray-500 mt-1">المدفوعات المحصّلة</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">الفواتير المعلّقة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{stats.pendingCount}</div>
            <p className="text-xs text-gray-500 mt-1">بانتظار إجراء العميل</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">الفواتير المتأخرة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.overdueCount}</div>
            <p className="text-xs text-gray-500 mt-1">تتطلب إجراءً فورياً</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Invoices Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">الفواتير الأخيرة</h2>
          <Link href="/invoices">
            <Button variant="link" className="cursor-pointer">عرض الكل</Button>
          </Link>
        </div>
        <InvoiceTable invoices={recentInvoices} />
      </div>
    </div>
  );
}
