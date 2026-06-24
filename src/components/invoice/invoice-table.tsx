import * as React from 'react';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { InvoiceStatusBadge } from './invoice-status-badge';
import { Button } from '@/components/ui/button';

export interface Invoice {
  id: string;
  client_name: string;
  client_email: string | null;
  status: string;
  total_amount: number;
  issue_date: string;
  due_date: string;
}

interface InvoiceTableProps {
  invoices: Invoice[];
  onDelete?: (id: string) => Promise<void>;
}

export function InvoiceTable({ invoices, onDelete }: InvoiceTableProps) {
  return (
    <div className="rounded-lg border border-gray-200 overflow-hidden bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>العميل</TableHead>
            <TableHead>تاريخ الإصدار</TableHead>
            <TableHead>تاريخ الاستحقاق</TableHead>
            <TableHead>الحالة</TableHead>
            <TableHead className="text-right">المبلغ</TableHead>
            <TableHead className="text-right">الإجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center text-gray-500">
                لا توجد فواتير. أنشئ فاتورتك الأولى!
              </TableCell>
            </TableRow>
          ) : (
            invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell>
                  <div>
                    <div className="font-semibold text-gray-900">{invoice.client_name}</div>
                    {invoice.client_email && (
                      <div className="text-xs text-gray-500">{invoice.client_email}</div>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-gray-600">
                  {new Date(invoice.issue_date).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-gray-600">
                  {new Date(invoice.due_date).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <InvoiceStatusBadge status={invoice.status} />
                </TableCell>
                <TableCell className="text-right font-medium text-gray-900">
                  ${Number(invoice.total_amount).toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Link href={`/invoices/${invoice.id}`}>
                    <Button variant="outline" size="sm">
                      عرض/تعديل
                    </Button>
                  </Link>
                  {onDelete && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => onDelete(invoice.id)}
                    >
                      حذف
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
