'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createInvoiceAction(data: {
  client_name: string;
  client_email: string;
  status: 'PENDING' | 'PAID' | 'OVERDUE';
  total_amount: number;
  issue_date: string;
  due_date: string;
}) {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: 'Unauthorized' };
  }

  const { error } = await supabase.from('invoices').insert({
    user_id: user.id,
    client_name: data.client_name,
    client_email: data.client_email || null,
    status: data.status,
    total_amount: data.total_amount,
    issue_date: data.issue_date,
    due_date: data.due_date,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/');
  revalidatePath('/invoices');
  redirect('/invoices');
}

export async function updateInvoiceAction(
  id: string,
  data: {
    client_name: string;
    client_email: string;
    status: 'PENDING' | 'PAID' | 'OVERDUE';
    total_amount: number;
    issue_date: string;
    due_date: string;
  }
) {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: 'Unauthorized' };
  }

  const { error } = await supabase
    .from('invoices')
    .update({
      client_name: data.client_name,
      client_email: data.client_email || null,
      status: data.status,
      total_amount: data.total_amount,
      issue_date: data.issue_date,
      due_date: data.due_date,
    })
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/');
  revalidatePath('/invoices');
  revalidatePath(`/invoices/${id}`);
  redirect('/invoices');
}

export async function deleteInvoiceAction(id: string) {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: 'Unauthorized' };
  }

  const { error } = await supabase
    .from('invoices')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/');
  revalidatePath('/invoices');
  return { success: true };
}
