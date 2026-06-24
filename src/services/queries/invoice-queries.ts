import { createClient } from '@/lib/supabase/server';

export async function getInvoices() {
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return [];
  }

  const { data, error } = await supabase
    .from('invoices')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching invoices:', error);
    return [];
  }

  return data || [];
}

export async function getInvoiceById(id: string) {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return null;
  }

  const { data, error } = await supabase
    .from('invoices')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single();

  if (error) {
    console.error(`Error fetching invoice ${id}:`, error);
    return null;
  }

  return data;
}

export async function getDashboardStats() {
  const invoices = await getInvoices();

  const totalAmount = invoices.reduce((acc, inv) => acc + Number(inv.total_amount), 0);
  const paidCount = invoices.filter((inv) => inv.status === 'PAID').length;
  const pendingCount = invoices.filter((inv) => inv.status === 'PENDING').length;
  const overdueCount = invoices.filter((inv) => inv.status === 'OVERDUE').length;

  return {
    totalInvoices: invoices.length,
    totalAmount,
    paidCount,
    pendingCount,
    overdueCount,
  };
}
