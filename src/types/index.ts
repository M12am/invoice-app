export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  updated_at: string;
}

export interface Invoice {
  id: string;
  user_id: string;
  client_name: string;
  client_email: string | null;
  status: 'PENDING' | 'PAID' | 'OVERDUE' | string;
  total_amount: number;
  issue_date: string;
  due_date: string;
  created_at: string;
  updated_at: string;
}
