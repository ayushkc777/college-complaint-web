"use client";

import { Suspense, useMemo, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { resetPassword } from "@/lib/api/auth";
import { ResetPasswordData, resetPasswordSchema } from "../schema";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const tokenFromQuery = useMemo(() => searchParams.get("token") ?? "", [searchParams]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordData>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onSubmit",
    defaultValues: {
      token: tokenFromQuery,
    },
  });

  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const submit = async (values: ResetPasswordData) => {
    setError(null);
    setSuccess(null);
    startTransition(async () => {
      try {
        const response = await resetPassword(values);
        if (!response.success) {
          throw new Error(response.message || "Reset failed");
        }
        setSuccess(response.message || "Password reset successful.");
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Reset failed");
      }
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-blue-500">Password Recovery</p>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Reset Password
        </h1>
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

        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="token">
            Reset token
          </label>
          <input
            id="token"
            type="text"
            className="h-11 w-full rounded-xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            {...register("token")}
          />
          {errors.token?.message && <p className="text-xs text-red-600">{errors.token.message}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="password">
            New password
          </label>
          <input
            id="password"
            type="password"
            className="h-11 w-full rounded-xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            {...register("password")}
          />
          {errors.password?.message && (
            <p className="text-xs text-red-600">{errors.password.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <label
            className="text-sm font-medium text-slate-700 dark:text-slate-200"
            htmlFor="confirmPassword"
          >
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type="password"
            className="h-11 w-full rounded-xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword?.message && (
            <p className="text-xs text-red-600">{errors.confirmPassword.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || pending}
          className="h-11 w-full rounded-xl bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {isSubmitting || pending ? "Resetting..." : "Reset password"}
        </button>
      </form>

      <p className="text-sm text-slate-500 dark:text-slate-400">
        Back to <Link href="/login" className="font-semibold text-blue-600 hover:underline">Log in</Link>
      </p>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="text-sm text-slate-500">Loading reset form...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
