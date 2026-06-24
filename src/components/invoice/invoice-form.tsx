'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';

export interface InvoiceFormValues {
  client_name: string;
  client_email: string;
  status: 'PENDING' | 'PAID' | 'OVERDUE';
  total_amount: number;
  issue_date: string;
  due_date: string;
}

interface InvoiceFormProps {
  initialValues?: Partial<InvoiceFormValues>;
  onSubmit: (values: InvoiceFormValues) => void;
  isLoading?: boolean;
}

export function InvoiceForm({ initialValues, onSubmit, isLoading }: InvoiceFormProps) {
  const [form, setForm] = React.useState<InvoiceFormValues>({
    client_name: initialValues?.client_name || '',
    client_email: initialValues?.client_email || '',
    status: (initialValues?.status as 'PENDING' | 'PAID' | 'OVERDUE') || 'PENDING',
    total_amount: initialValues?.total_amount || 0,
    issue_date: initialValues?.issue_date || new Date().toISOString().split('T')[0],
    due_date: initialValues?.due_date || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'total_amount' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">اسم العميل *</label>
        <Input
          type="text"
          name="client_name"
          value={form.client_name}
          onChange={handleChange}
          required
          placeholder="شركة العميل المحدودة"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">بريد العميل الإلكتروني</label>
        <Input
          type="email"
          name="client_email"
          value={form.client_email}
          onChange={handleChange}
          placeholder="billing@client.com"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">الحالة</label>
          <Select name="status" value={form.status} onChange={handleChange}>
            <option value="PENDING">معلّقة</option>
            <option value="PAID">مدفوعة</option>
            <option value="OVERDUE">متأخرة</option>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">المبلغ ($) *</label>
          <Input
            type="number"
            step="0.01"
            name="total_amount"
            value={form.total_amount || ''}
            onChange={handleChange}
            required
            placeholder="0.00"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">تاريخ الإصدار *</label>
          <Input
            type="date"
            name="issue_date"
            value={form.issue_date}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">تاريخ الاستحقاق *</label>
          <Input
            type="date"
            name="due_date"
            value={form.due_date}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className="pt-4 flex justify-end space-x-2">
        <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
          {isLoading ? 'جاريٍ الحفظ...' : 'حفظ الفاتورة'}
        </Button>
      </div>
    </form>
  );
}
