'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { User } from '@supabase/supabase-js'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, XCircle, Loader2, Database, Shield, Users } from 'lucide-react'

export function AuthTest() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [dbTest, setDbTest] = useState<'loading' | 'success' | 'error'>('loading')
  const [dbError, setDbError] = useState<string>('')
  const supabase = createClient()

  useEffect(() => {
    // Test auth state
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }

    getUser()

    // Test database connection
    const testDatabase = async () => {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('count')
          .limit(1)
        
        if (error) {
          setDbTest('error')
          setDbError(error.message)
        } else {
          setDbTest('success')
        }
      } catch (error) {
        setDbTest('error')
        setDbError((error as Error).message)
      }
    }

    testDatabase()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => subscription.unsubscribe()
  }, [supabase])

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback?next=/dashboard`
      }
    })
    if (error) console.error('Error:', error.message)
  }

  const signInWithEmail = async () => {
    const email = prompt('Enter your email:')
    if (!email) return

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/api/auth/callback?next=/dashboard`
      }
    })
    
    if (error) {
      alert('Error: ' + error.message)
    } else {
      alert('Check your email for the magic link!')
    }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Authentication Test
          </CardTitle>
          <CardDescription>
            Test Supabase authentication and database connection
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Auth Status */}
          <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : user ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600" />
            )}
            <div>
              <p className="font-medium">
                {loading ? 'Checking authentication...' : user ? 'Authenticated' : 'Not authenticated'}
              </p>
              {user && (
                <p className="text-sm text-gray-600">
                  {user.email} • {user.user_metadata?.full_name || 'No name'}
                </p>
              )}
            </div>
          </div>

          {/* Database Status */}
          <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
            {dbTest === 'loading' ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : dbTest === 'success' ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600" />
            )}
            <div>
              <p className="font-medium">
                {dbTest === 'loading' ? 'Testing database...' : 
                 dbTest === 'success' ? 'Database connected' : 'Database error'}
              </p>
              {dbTest === 'error' && (
                <p className="text-sm text-red-600">{dbError}</p>
              )}
            </div>
          </div>

          {/* Auth Actions */}
          <div className="space-y-2">
            {!user ? (
              <>
                <Button onClick={signInWithGoogle} className="w-full">
                  Sign in with Google
                </Button>
                <Button onClick={signInWithEmail} variant="outline" className="w-full">
                  Sign in with Email
                </Button>
              </>
            ) : (
              <Button onClick={signOut} variant="outline" className="w-full">
                Sign Out
              </Button>
            )}
          </div>

          {/* Environment Info */}
          <div className="text-xs text-gray-500 space-y-1">
            <p>Supabase URL: {process.env.NEXT_PUBLIC_SUPABASE_URL}</p>
            <p>App URL: {process.env.NEXT_PUBLIC_APP_URL}</p>
            <p>Current URL: {typeof window !== 'undefined' ? window.location.origin : 'Server'}</p>
          </div>
        </CardContent>
      </Card>

      {/* Database Test Results */}
      {user && dbTest === 'success' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Database Test
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-green-600">✅ Successfully connected to database</p>
            <p className="text-sm text-gray-600 mt-2">
              The profiles table exists and is accessible. Your authentication setup is working correctly!
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}