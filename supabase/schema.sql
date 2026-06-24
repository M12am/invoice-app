-- Supabase Database Schema for Invoice Web Application
-- Senior DBA Implementation Plan
-- Target: PostgreSQL (Supabase Compatible)

-- =========================================================================
-- 0. CLEANUP (Optional - Uncomment if you want to rebuild the schema)
-- =========================================================================
-- DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
-- DROP FUNCTION IF EXISTS public.handle_new_user();
-- DROP TRIGGER IF EXISTS on_profile_updated ON public.profiles;
-- DROP TRIGGER IF EXISTS on_invoice_updated ON public.invoices;
-- DROP FUNCTION IF EXISTS public.handle_updated_at();
-- DROP TABLE IF EXISTS public.invoices;
-- DROP TABLE IF EXISTS public.profiles;

-- =========================================================================
-- 1. TABLES CREATION
-- =========================================================================

-- 1.1 PROFILES TABLE
-- Extends the Supabase auth.users table with application-specific details.
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 1.2 INVOICES TABLE
-- Stores individual invoice details referencing the creator profile.
CREATE TABLE IF NOT EXISTS public.invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    client_name TEXT NOT NULL CHECK (char_length(client_name) > 0),
    client_email TEXT,
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PAID', 'PENDING', 'OVERDUE')),
    total_amount NUMERIC(12, 2) NOT NULL DEFAULT 0.00 CHECK (total_amount >= 0),
    issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
    due_date DATE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    
    -- Ensure due_date is on or after issue_date
    CONSTRAINT chk_due_date_after_issue CHECK (due_date >= issue_date)
);

-- Enable Row Level Security
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;

-- =========================================================================
-- 2. AUTOMATION & TRIGGERS
-- =========================================================================

-- 2.1 AUTOMATIC UPDATED_AT TIMESTAMP
-- Function to automatically refresh the updated_at timestamp on row modification.
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$;

-- Apply updated_at trigger to profiles
CREATE OR REPLACE TRIGGER on_profile_updated
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- Apply updated_at trigger to invoices
CREATE OR REPLACE TRIGGER on_invoice_updated
    BEFORE UPDATE ON public.invoices
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- 2.2 AUTH TO PROFILE SYNC TRIGGER
-- Automatically inserts a corresponding profile row whenever a new user signs up.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER -- Runs with high privileges to write to public.profiles
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', '')
    );
    RETURN NEW;
END;
$$;

-- Trigger attached to auth.users (managed by Supabase Auth)
CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- =========================================================================
-- 3. INDEXES FOR PERFORMANCE
-- =========================================================================

-- Index on the foreign key to speed up queries fetching a user's invoices
CREATE INDEX IF NOT EXISTS idx_invoices_user_id ON public.invoices(user_id);

-- Index on status for quick filtering of PAID/PENDING/OVERDUE invoices
CREATE INDEX IF NOT EXISTS idx_invoices_status ON public.invoices(status);

-- Index on due_date for checking overdue invoices or sorting by deadline
CREATE INDEX IF NOT EXISTS idx_invoices_due_date ON public.invoices(due_date);

-- =========================================================================
-- 4. ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

-- 4.1 PROFILES POLICIES
-- Users can view their own profile
CREATE POLICY "Users can view own profile" 
    ON public.profiles 
    FOR SELECT 
    USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile" 
    ON public.profiles 
    FOR UPDATE 
    USING (auth.uid() = id);

-- 4.2 INVOICES POLICIES
-- Users can view their own invoices
CREATE POLICY "Users can view own invoices" 
    ON public.invoices 
    FOR SELECT 
    USING (auth.uid() = user_id);

-- Users can create invoices for themselves
CREATE POLICY "Users can insert own invoices" 
    ON public.invoices 
    FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

-- Users can update their own invoices
CREATE POLICY "Users can update own invoices" 
    ON public.invoices 
    FOR UPDATE 
    USING (auth.uid() = user_id);

-- Users can delete their own invoices
CREATE POLICY "Users can delete own invoices" 
    ON public.invoices 
    FOR DELETE 
    USING (auth.uid() = user_id);
