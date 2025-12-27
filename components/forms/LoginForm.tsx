"use client"

import React from 'react'
import { loginSchema } from "@/lib/validation/auth-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

type LoginInput = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
  }) as {
    register: (name: string) => Record<string, unknown>
    handleSubmit: (fn: (data: LoginInput) => unknown) => (e?: unknown) => unknown
    formState: { errors: Record<string, { message?: string } | undefined>; isSubmitting?: boolean }
  }

  const [serverError, setServerError] = React.useState<string | null>(null)

  const onSubmit = async (data: LoginInput) => {
    setServerError(null)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        setServerError(body?.error || 'Login failed')
        return
      }

      // On success redirect to dashboard
      router.push('/auth/dashboard')
    } catch (err) {
      setServerError('Network error')
      console.error(err)
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full max-w-md bg-white p-8 shadow-lg rounded-xl border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-800 text-center">Student Login</h2>
      
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Institutional Email</label>
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
          <input
            id="email"
            {...register("email")}
            type="email"
            placeholder="College Email"
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>
        {errors.email && <p className="text-red-500 text-xs mt-1">{String(errors.email?.message)}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
          <input
            id="password"
            {...register("password")}
            type="password"
            placeholder="Password"
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>
        {errors.password && <p className="text-red-500 text-xs mt-1">{String(errors.password?.message)}</p>}
      </div>

      {serverError && <p className="text-red-600 text-sm">{serverError}</p>}

      <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 text-white p-2.5 rounded-md font-semibold hover:bg-blue-700 transition-colors disabled:opacity-60">
        {isSubmitting ? 'Signing in…' : 'Sign In'}
      </button>
    </form>
  );
}