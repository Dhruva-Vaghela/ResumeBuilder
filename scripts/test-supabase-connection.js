// Test Supabase connection
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env' })

async function testConnection() {
  console.log('🔍 Testing Supabase connection...')
  
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  
  if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Missing Supabase environment variables')
    console.log('Required variables:')
    console.log('- NEXT_PUBLIC_SUPABASE_URL')
    console.log('- NEXT_PUBLIC_SUPABASE_ANON_KEY')
    return
  }
  
  console.log('📡 Supabase URL:', supabaseUrl)
  console.log('🔑 Anon Key:', supabaseKey.substring(0, 20) + '...')
  
  const supabase = createClient(supabaseUrl, supabaseKey)
  
  try {
    // Test basic connection
    console.log('\n🧪 Testing basic connection...')
    const { data, error } = await supabase.from('profiles').select('count').limit(1)
    
    if (error) {
      console.error('❌ Connection failed:', error.message)
      
      if (error.message.includes('relation "profiles" does not exist')) {
        console.log('\n💡 The profiles table does not exist yet.')
        console.log('Please run the setup script in your Supabase SQL Editor:')
        console.log('📄 Copy the contents of scripts/setup-supabase.sql')
        console.log('🔗 Go to: https://app.supabase.com/project/jiaajvvvdlpkulmbwauc/sql')
      }
      return
    }
    
    console.log('✅ Basic connection successful!')
    
    // Test auth
    console.log('\n🔐 Testing auth configuration...')
    const { data: authData, error: authError } = await supabase.auth.getSession()
    
    if (authError) {
      console.error('❌ Auth test failed:', authError.message)
      return
    }
    
    console.log('✅ Auth configuration working!')
    console.log('📊 Current session:', authData.session ? 'Active' : 'None (expected for server-side test)')
    
    console.log('\n🎉 Supabase connection test completed successfully!')
    console.log('\n📋 Next steps:')
    console.log('1. Make sure you\'ve run the database setup script')
    console.log('2. Configure authentication providers in Supabase dashboard')
    console.log('3. Test the login flow in your app')
    
  } catch (error) {
    console.error('❌ Unexpected error:', error.message)
  }
}

testConnection()