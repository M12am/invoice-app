import * as React from 'react';
import { getInvoiceById } from '@/services/queries/invoice-queries';
import { updateInvoiceAction } from '@/services/actions/invoice-actions';
import { InvoiceForm, InvoiceFormValues } from '@/components/invoice/invoice-form';
import { InvoiceDetailsCard } from '@/components/invoice/invoice-details-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { notFound } from 'next/navigation';

interface EditInvoicePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditInvoicePage({ params }: EditInvoicePageProps) {
  const resolvedParams = await params;
  const invoice = await getInvoiceById(resolvedParams.id);

  if (!invoice) {
    notFound();
  }

  async function handleUpdate(values: InvoiceFormValues) {
    'use server';
    await updateInvoiceAction(resolvedParams.id, values);
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">إدارة الفاتورة</h1>
        <p className="text-gray-500 mt-1">مراجعة أو تحديث هذه الفاتورة</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>تعديل التفاصيل</CardTitle>
              <CardDescription>تعديل الحالة أو التواريخ أو المبلغ الإجمالي</CardDescription>
            </CardHeader>
            <CardContent>
              <InvoiceForm
                initialValues={{
                  client_name: invoice.client_name,
                  client_email: invoice.client_email || '',
                  status: invoice.status as 'PENDING' | 'PAID' | 'OVERDUE',
                  total_amount: Number(invoice.total_amount),
                  issue_date: invoice.issue_date,
                  due_date: invoice.due_date,
                }}
                onSubmit={handleUpdate}
              />
            </CardContent>
          </Card>
        </div>

        <div>
          <InvoiceDetailsCard invoice={invoice} />
        </div>
      </div>
    </div>
  );
}
