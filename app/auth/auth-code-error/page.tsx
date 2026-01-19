'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle, RefreshCw, Mail } from 'lucide-react'

function AuthErrorContent() {
  const searchParams = useSearchParams()
  const error = searchParams.get('error')
  const errorDescription = searchParams.get('error_description')

  const getErrorMessage = () => {
    switch (error) {
      case 'otp_expired':
        return {
          title: 'Magic Link Expired',
          description: 'The magic link has expired. Magic links are only valid for 1 hour.',
          suggestions: ['Request a new magic link', 'Check if you clicked an old link']
        }
      case 'access_denied':
        return {
          title: 'Access Denied',
          description: 'The authentication request was denied.',
          suggestions: ['Try requesting a new magic link', 'Check your email for the latest link', 'Ensure you\'re using the correct email address']
        }
      case 'session_exchange_failed':
        return {
          title: 'Session Exchange Failed',
          description: 'Failed to create your session after authentication.',
          suggestions: ['Try logging in again', 'Clear your browser cache', 'Contact support if the issue persists']
        }
      default:
        return {
          title: 'Authentication Error',
          description: errorDescription || 'An unknown authentication error occurred.',
          suggestions: ['Try logging in again', 'Check your internet connection', 'Contact support if the issue persists']
        }
    }
  }

  const errorInfo = getErrorMessage()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-red-100">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <CardTitle className="mt-4 text-red-600">{errorInfo.title}</CardTitle>
            <CardDescription>
              {errorInfo.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Error:</strong> {error}
                  {errorDescription && (
                    <>
                      <br />
                      <strong>Details:</strong> {decodeURIComponent(errorDescription)}
                    </>
                  )}
                </AlertDescription>
              </Alert>
            )}

            <div>
              <h4 className="font-medium mb-2">What you can try:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                {errorInfo.suggestions.map((suggestion, index) => (
                  <li key={index}>• {suggestion}</li>
                ))}
              </ul>
            </div>
            
            <div className="flex flex-col space-y-2">
              <Button asChild>
                <Link href="/quick-login">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Try Quick Login
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/login">
                  <Mail className="w-4 h-4 mr-2" />
                  Back to Login
                </Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/">
                  Back to Home
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Need Help?</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-gray-600 space-y-2">
            <p><strong>Magic Link Tips:</strong></p>
            <ul className="space-y-1">
              <li>• Links expire after 1 hour</li>
              <li>• Each link can only be used once</li>
              <li>• Check your spam/junk folder</li>
              <li>• Make sure you're clicking the latest link</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function AuthCodeErrorPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <AuthErrorContent />
    </Suspense>
  )
}