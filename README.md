# Supabase Invoice App Database Schema

This repository contains a professional, production-ready PostgreSQL schema designed for an Invoice Web Application built on **Supabase**.

It consists of two core tables: `profiles` (which automatically links to Supabase Auth) and `invoices` (which stores the invoice details).

---

## Schema Architecture

```mermaid
erDiagram
    auth_users ||--|| profiles : "extends (1:1)"
    profiles ||--o{ invoices : "owns"
```

### 1. `profiles` Table
Stores custom profile information for authenticated users.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, references `auth.users(id)` | Matches the unique authenticated user ID. |
| `email` | `TEXT` | `UNIQUE`, `NOT NULL` | User's email address. |
| `full_name` | `TEXT` | - | User's display name. |
| `updated_at` | `TIMESTAMPTZ`| `NOT NULL`, Default: `now()` | Last update timestamp (auto-managed by trigger). |

### 2. `invoices` Table
Stores invoice entries owned by a user.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY`, Default: `gen_random_uuid()` | Unique identifier for each invoice. |
| `user_id` | `UUID` | `NOT NULL`, references `profiles(id)` | Owner of the invoice. |
| `client_name` | `TEXT` | `NOT NULL`, Checked: `length > 0` | The name of the client being billed. |
| `client_email`| `TEXT` | - | Email address of the client. |
| `status` | `TEXT` | `NOT NULL`, Checked: `PAID`, `PENDING`, `OVERDUE` | The current invoice status. |
| `total_amount`| `NUMERIC(12,2)`| `NOT NULL`, Checked: `>= 0`, Default: `0.00` | The invoice total (high-precision currency). |
| `issue_date`  | `DATE` | `NOT NULL`, Default: `current_date` | The date the invoice is issued. |
| `due_date`    | `DATE` | `NOT NULL`, Checked: `>= issue_date` | The payment due date. |
| `created_at`  | `TIMESTAMPTZ`| `NOT NULL`, Default: `now()` | Record creation timestamp. |
| `updated_at`  | `TIMESTAMPTZ`| `NOT NULL`, Default: `now()` | Record last update timestamp (auto-managed by trigger). |

---

## Core DBA Design Details

### 1. Automated Syncing on Signup
A PostgreSQL function and trigger (`on_auth_user_created`) are configured to listen directly to the internal `auth.users` table. Whenever a user registers through Supabase Auth (e.g. Email/Password, Google OAuth, Magic Link), a matching record is created in `public.profiles` automatically, extracting:
- The user's ID
- The user's Email
- The user's Name (if provided during signup metadata as `full_name`)

### 2. Row Level Security (RLS)
Security is implemented at the database level. Direct API queries via the Supabase client will be secure by default:
- **Profiles**:
  - Users can read and update only their own profile details.
  - Users cannot see other users' profiles.
- **Invoices**:
  - Users can perform CRUD operations only on invoices they own (`user_id = auth.uid()`).
  - Standard API requests cannot bypass this filter.

### 3. Performance Indexes
High-efficiency indexes have been built on columns that will undergo frequent sorting, joins, or filtering:
- `idx_invoices_user_id`: Optimizes lookups for pulling all invoices owned by a specific logged-in user.
- `idx_invoices_status`: Speeds up filtering for dashboards or lists (e.g. "Find all OVERDUE invoices").
- `idx_invoices_due_date`: Accelerates chronological sorting and cron tasks checking for due dates.

---

## Deployment Instructions

### Method 1: Using the Supabase Dashboard (Recommended)

1. Open your [Supabase Dashboard](https://supabase.com/dashboard).
2. Select your project.
3. In the left navigation, click on **SQL Editor**.
4. Click **New Query** to create a blank query sheet.
5. Copy the contents of [`supabase/schema.sql`](file:///Users/mohammed/incoive_tow/supabase/schema.sql) and paste them into the SQL Editor.
6. Click **Run** (or press `Cmd + Enter` / `Ctrl + Enter`).
7. You should see a success message: `Success. No rows returned.`

### Method 2: Using the Supabase CLI

If you are developing locally:
1. Ensure your CLI is initialized: `supabase init`
2. Generate a migration: `supabase migration new init_invoice_schema`
3. Copy [`supabase/schema.sql`](file:///Users/mohammed/incoive_tow/supabase/schema.sql) into the newly created `.sql` file in `supabase/migrations/`.
4. Apply the migration: `supabase db push`

---

## Verification & Testing (SQL Editor)

You can verify the setup works correctly by running these queries in the SQL Editor:

### 1. Verify Auth Sync Trigger
Mock a user signup in the `auth.users` table:
```sql
-- Simulate a user signup in auth schema
INSERT INTO auth.users (id, email)
VALUES ('00000000-0000-0000-0000-000000000001', 'senior_dev@example.com');

-- Check if profile was created automatically
SELECT * FROM public.profiles WHERE id = '00000000-0000-0000-0000-000000000001';
```

### 2. Verify Invoice Constraints
Try inserting an invoice with invalid dates or statuses:
```sql
-- This will fail: Invalid status (DRAFT is not allowed)
INSERT INTO public.invoices (user_id, client_name, status, total_amount, due_date)
VALUES ('00000000-0000-0000-0000-000000000001', 'Client Corp', 'DRAFT', 100.00, '2026-12-31');

-- This will fail: due_date is before issue_date
INSERT INTO public.invoices (user_id, client_name, status, total_amount, issue_date, due_date)
VALUES ('00000000-0000-0000-0000-000000000001', 'Client Corp', 'PENDING', 100.00, '2026-06-25', '2026-06-20');

-- This will succeed: Correct constraints
INSERT INTO public.invoices (user_id, client_name, status, total_amount, issue_date, due_date)
VALUES ('00000000-0000-0000-0000-000000000001', 'Client Corp', 'PENDING', 2500.50, '2026-06-20', '2026-07-20');
```
# invoice-app
# Invoice-Apps
