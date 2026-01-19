'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function QuickTestPage() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const testConnection = async () => {
    setLoading(true)
    setMessage('Testing Supabase connection...')
    
    try {
      // Test basic connection
      const { data, error } = await supabase.from('profiles').select('count').limit(1)
      
      if (error) {
        setMessage(`❌ Database Error: ${error.message}`)
      } else {
        setMessage('✅ Database connection successful!')
      }
    } catch (error) {
      setMessage(`❌ Connection Error: ${(error as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  const testAuth = async () => {
    setLoading(true)
    setMessage('Testing auth session...')
    
    try {
      const { data: { session }, error } = await supabase.auth.getSession()
      
      if (error) {
        setMessage(`❌ Auth Error: ${error.message}`)
      } else if (session) {
        setMessage(`✅ Already signed in as: ${session.user.email}`)
      } else {
        setMessage('ℹ️ No active session (not signed in)')
      }
    } catch (error) {
      setMessage(`❌ Auth Test Error: ${(error as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  const sendTestEmail = async () => {
    const email = prompt('Enter your email:')
    if (!email) return

    setLoading(true)
    setMessage('Sending magic link...')
    
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `http://localhost:3000/quick-test`
        }
      })
      
      if (error) {
        setMessage(`❌ Email Error: ${error.message}`)
      } else {
        setMessage('✅ Magic link sent! Check your email and click the link.')
      }
    } catch (error) {
      setMessage(`❌ Send Error: ${(error as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Quick Authentication Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-3">
            <Button onClick={testConnection} disabled={loading}>
              1. Test Database Connection
            </Button>
            
            <Button onClick={testAuth} disabled={loading}>
              2. Test Auth Session
            </Button>
            
            <Button onClick={sendTestEmail} disabled={loading}>
              3. Send Magic Link
            </Button>
          </div>

          {message && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-mono">{message}</p>
            </div>
          )}

          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium mb-2">Environment Check:</h3>
            <p className="text-sm">App URL: {typeof window !== 'undefined' ? window.location.origin : 'Loading...'}</p>
            <p className="text-sm">Supabase URL: {process.env.NEXT_PUBLIC_SUPABASE_URL}</p>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <h3 className="font-medium mb-2">Instructions:</h3>
            <ol className="text-sm space-y-1 list-decimal list-inside">
              <li>Click "Test Database Connection" - should show ✅</li>
              <li>Click "Test Auth Session" - should show "No active session"</li>
              <li>Click "Send Magic Link" and enter your email</li>
              <li>Check your email and click the magic link</li>
              <li>You should be redirected back here</li>
              <li>Click "Test Auth Session" again - should show ✅ signed in</li>
            </ol>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}