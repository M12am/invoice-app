import * as React from 'react';
import Link from 'next/link';
import { getInvoices } from '@/services/queries/invoice-queries';
import { deleteInvoiceAction } from '@/services/actions/invoice-actions';
import { InvoiceTable } from '@/components/invoice/invoice-table';
import { Button } from '@/components/ui/button';

export default async function InvoicesPage() {
  const invoices = await getInvoices();

  async function handleDelete(id: string) {
    'use server';
    await deleteInvoiceAction(id);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">الفواتير</h1>
          <p className="text-gray-500 mt-1">إدارة ومتابعة عملائك المفوترين</p>
        </div>
        <Link href="/invoices/new">
          <Button className="cursor-pointer">إنشاء فاتورة</Button>
        </Link>
      </div>

      <InvoiceTable invoices={invoices} onDelete={handleDelete} />
    </div>
  );
}
