'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { createInvoiceAction } from '@/services/actions/invoice-actions';
import { InvoiceForm, InvoiceFormValues } from '@/components/invoice/invoice-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function NewInvoicePage() {
  const router = useRouter();
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (values: InvoiceFormValues) => {
    setError(null);
    setLoading(true);

    const result = await createInvoiceAction(values);

    if (result && result.error) {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">إنشاء فاتورة</h1>
        <p className="text-gray-500 mt-1">إصدار فاتورة جديدة للعميل</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-200">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>معلومات الفاتورة</CardTitle>
          <CardDescription>أدخل بيانات العميل وتفاصيل الدفع</CardDescription>
        </CardHeader>
        <CardContent>
          <InvoiceForm onSubmit={handleSubmit} isLoading={loading} />
        </CardContent>
      </Card>
    </div>
  );
}
