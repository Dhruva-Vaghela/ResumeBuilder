import { AuthTest } from '@/components/auth-test'

export default function TestAuthPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Supabase Authentication Test
          </h1>
          <p className="text-gray-600">
            Test your Supabase connection and authentication setup
          </p>
        </div>
        <AuthTest />
      </div>
    </div>
  )
}