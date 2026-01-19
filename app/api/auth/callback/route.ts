import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const error = searchParams.get('error')
  const errorDescription = searchParams.get('error_description')
  const next = searchParams.get('next') ?? '/dashboard'

  console.log('Auth callback called:', { code: !!code, error, errorDescription })

  // Handle error cases
  if (error) {
    console.error('Auth callback error:', error, errorDescription)
    const errorParams = new URLSearchParams({
      error: error,
      error_description: errorDescription || 'Unknown error'
    })
    return NextResponse.redirect(`${origin}/auth/auth-code-error?${errorParams}`)
  }

  if (code) {
    console.log('Processing auth code...')
    const supabase = await createClient()
    
    try {
      const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)
      
      if (exchangeError) {
        console.error('Code exchange error:', exchangeError)
        throw exchangeError
      }

      console.log('Auth successful, redirecting to:', next)
      
      const forwardedHost = request.headers.get('x-forwarded-host')
      const isLocalEnv = process.env.NODE_ENV === 'development'
      
      if (isLocalEnv) {
        return NextResponse.redirect(`${origin}${next}`)
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`)
      } else {
        return NextResponse.redirect(`${origin}${next}`)
      }
    } catch (error) {
      console.error('Session exchange failed:', error)
      const errorParams = new URLSearchParams({
        error: 'session_exchange_failed',
        error_description: (error as Error).message
      })
      return NextResponse.redirect(`${origin}/auth/auth-code-error?${errorParams}`)
    }
  }

  // No code and no error - invalid callback
  console.error('Invalid callback - no code or error provided')
  return NextResponse.redirect(`${origin}/auth/auth-code-error?error=invalid_request&error_description=No+authorization+code+provided`)
}