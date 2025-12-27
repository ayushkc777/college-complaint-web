import RegisterForm from '@/components/forms/RegisterForm'
import Link from 'next/link'

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md">
        <div className="bg-white p-8 rounded-xl shadow-md border border-slate-100">
          <h1 className="text-2xl font-semibold mb-2 text-center">Create your account</h1>
          <p className="text-sm text-slate-500 mb-6 text-center">Set up your account to submit and track complaints.</p>
          <RegisterForm />
          <p className="text-center text-sm text-slate-600 mt-4">
            Already registered? <Link href="/login" className="text-blue-600 hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </main>
  )
}