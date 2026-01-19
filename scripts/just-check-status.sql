-- Just Check What Exists
-- This script only checks, it doesn't create anything

SELECT 'Checking database status...' as message;

-- Check what tables exist
SELECT 
  'Tables that exist:' as check_type,
  table_name
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('profiles', 'resumes', 'cover_letters')
ORDER BY table_name;

-- Check columns in profiles table
SELECT 
  'Profiles table columns:' as check_type,
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'profiles' 
  AND table_schema = 'public'
ORDER BY ordinal_position;

-- Check if RLS is enabled
SELECT 
  'RLS status:' as check_type,
  tablename,
  rowsecurity as rls_enabled
FROM pg_tables 
WHERE schemaname = 'public' 
  AND tablename IN ('profiles', 'resumes', 'cover_letters');

-- Check existing policies
SELECT 
  'Existing policies:' as check_type,
  tablename,
  policyname
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

SELECT 'Status check completed!' as message;