"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState, useTransition } from "react";
import { forgotPassword } from "@/lib/api/auth";
import { ForgotPasswordData, forgotPasswordSchema } from "../schema";

export default function ForgotPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordData>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onSubmit",
  });

  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [tokenHint, setTokenHint] = useState<string | null>(null);

  const submit = async (values: ForgotPasswordData) => {
    setError(null);
    setSuccess(null);
    setTokenHint(null);

    startTransition(async () => {
      try {
        const response = await forgotPassword(values);
        if (!response.success) {
          throw new Error(response.message || "Request failed");
        }
        setSuccess(response.message || "Reset instructions sent.");
        if (response.data?.token) {
          setTokenHint(response.data.token);
        }
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Request failed");
      }
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-blue-500">Password Recovery</p>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Forgot Password
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-300">
          Enter your account email and we will send reset instructions.
        </p>
      </div>

      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
            {error}
          </p>
        )}
        {success && (
          <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
            {success}
          </p>
        )}
        {tokenHint && (
          <p className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-xs text-blue-700">
            Dev token: {tokenHint}
          </p>
        )}

        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="h-11 w-full rounded-xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email?.message && <p className="text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || pending}
          className="h-11 w-full rounded-xl bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {isSubmitting || pending ? "Submitting..." : "Send reset link"}
        </button>
      </form>

      <p className="text-sm text-slate-500 dark:text-slate-400">
        Back to <Link href="/login" className="font-semibold text-blue-600 hover:underline">Log in</Link>
      </p>
    </div>
  );
}
