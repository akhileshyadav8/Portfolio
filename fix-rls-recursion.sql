-- Fix infinite RLS recursion on user_roles table
-- Run this in your Supabase SQL Editor

-- 1. Drop the old recursive policies
DROP POLICY IF EXISTS "Admins can do everything on user_roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can read their own roles" ON public.user_roles;

-- 2. Create a clean, recursion-free policy that allows the app to check roles
CREATE POLICY "Allow select for anyone" ON public.user_roles
    FOR SELECT USING (true);

-- 3. Create a policy that allows admins to insert/update/delete using the helper function
CREATE POLICY "Allow admins to manage roles" ON public.user_roles
    FOR ALL TO authenticated USING (
        public.has_role('admin', auth.uid())
    );

SELECT 'RLS recursion fixed successfully!' as status;
