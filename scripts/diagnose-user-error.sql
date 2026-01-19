-- Diagnose User Creation Error
-- Run this to see what's causing the "Database error saving new user"

-- Check if profiles table exists and its structure
SELECT 'Profiles table structure:' as check_type;
SELECT 
  column_name, 
  data_type, 
  is_nullable,
  column_default
FROM information_schema.columns 
WHERE table_name = 'profiles' AND table_schema = 'public'
ORDER BY ordinal_position;

-- Check if the trigger exists
SELECT 'Trigger status:' as check_type;
SELECT 
  trigger_name,
  event_object_table,
  action_timing,
  event_manipulation
FROM information_schema.triggers 
WHERE event_object_schema = 'public' 
  OR event_object_schema = 'auth';

-- Check if the function exists
SELECT 'Function status:' as check_type;
SELECT 
  routine_name,
  routine_type
FROM information_schema.routines 
WHERE routine_schema = 'public' 
  AND routine_name = 'handle_new_user';

-- Check RLS status
SELECT 'RLS status:' as check_type;
SELECT 
  schemaname,
  tablename,
  rowsecurity as rls_enabled
FROM pg_tables 
WHERE schemaname = 'public' 
  AND tablename = 'profiles';

-- Check policies
SELECT 'Policies:' as check_type;
SELECT 
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies 
WHERE schemaname = 'public' 
  AND tablename = 'profiles';

SELECT 'Diagnosis complete!' as result;