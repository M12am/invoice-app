import * as React from 'react';
import { Badge } from '@/components/ui/badge';

interface InvoiceStatusBadgeProps {
  status: 'PAID' | 'PENDING' | 'OVERDUE' | string;
}

export function InvoiceStatusBadge({ status }: InvoiceStatusBadgeProps) {
  let variant: 'success' | 'warning' | 'destructive' | 'secondary' = 'secondary';
  
  if (status === 'PAID') {
    variant = 'success';
  } else if (status === 'PENDING') {
    variant = 'warning';
  } else if (status === 'OVERDUE') {
    variant = 'destructive';
  }

  const statusLabel: Record<string, string> = {
    PAID: 'مدفوعة',
    PENDING: 'معلّقة',
    OVERDUE: 'متأخرة',
  };

  return (
    <Badge variant={variant}>
      {statusLabel[status] || status}
    </Badge>
  );
}
