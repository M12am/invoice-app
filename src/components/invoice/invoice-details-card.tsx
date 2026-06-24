import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { InvoiceStatusBadge } from './invoice-status-badge';

interface InvoiceDetailsCardProps {
  invoice: {
    id: string;
    client_name: string;
    client_email: string | null;
    status: string;
    total_amount: number;
    issue_date: string;
    due_date: string;
  };
}

export function InvoiceDetailsCard({ invoice }: InvoiceDetailsCardProps) {
  return (
    <Card>
      <CardHeader className="border-b border-gray-50/75 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <CardTitle className="text-xl">ملخص الفاتورة</CardTitle>
            <CardDescription className="text-xs text-gray-500 font-mono mt-0.5">
              رقم الفاتورة: {invoice.id}
            </CardDescription>
          </div>
          <InvoiceStatusBadge status={invoice.status} />
        </div>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">بيانات العميل</span>
            <span className="block font-medium text-gray-900 mt-1">{invoice.client_name}</span>
            {invoice.client_email && (
              <span className="block text-sm text-gray-500">{invoice.client_email}</span>
            )}
          </div>
          <div className="text-right">
            <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">إجمالي المبلغ</span>
            <span className="block text-2xl font-bold text-gray-900 mt-1">
              ${Number(invoice.total_amount).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50/75">
          <div>
            <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">تاريخ الإصدار</span>
            <span className="block text-sm text-gray-700 mt-1">
              {new Date(invoice.issue_date).toLocaleDateString('ar-SA', {
                dateStyle: 'long',
              })}
            </span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">تاريخ الاستحقاق</span>
            <span className="block text-sm text-gray-700 mt-1">
              {new Date(invoice.due_date).toLocaleDateString('ar-SA', {
                dateStyle: 'long',
              })}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
