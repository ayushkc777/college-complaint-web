import LoginForm from '@/components/forms/LoginForm'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md">
        <div className="bg-white p-8 rounded-xl shadow-md border border-slate-100">
          <h1 className="text-2xl font-semibold mb-2 text-center">Portal Login</h1>
          <p className="text-sm text-slate-500 mb-6 text-center">Sign in with your college credentials to access the complaint portal.</p>
          <LoginForm />
          <p className="text-center text-sm text-slate-600 mt-4">
            New here? <Link href="/register" className="text-blue-600 hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </main>
  )
}