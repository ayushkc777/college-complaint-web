"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LoginData, loginSchema } from "../schema";
import { handleLogin } from "@/lib/actions/auth-action";

export default function LoginForm() {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginData>({
        resolver: zodResolver(loginSchema),
        mode: "onSubmit",
    });
    const [pending, setTransition] = useTransition()
    const [error, setError] = useState<string | null>(null);

    const submit = async (values: LoginData) => {
        setError(null);

        // GOTO
        setTransition(async () => {
            try {
                const response = await handleLogin(values);
                if (!response.success) {
                    throw new Error(response.message);
                }
                if (response.success) {
                    router.push("/user/dashboard");
                } else {
                    setError('Login failed');
                }
            } catch (err: unknown) {
                setError(err instanceof Error ? err.message : "Login failed");
            }
        })
    };

    return (
        <form onSubmit={handleSubmit(submit)} className="space-y-4">
            {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700 dark:border-rose-900/60 dark:bg-rose-900/30 dark:text-rose-200">{error}</p>
            )}
            <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="h-11 w-full rounded-xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    {...register("email")}
                    placeholder="you@example.com"
                />
                {errors.email?.message && (
                    <p className="text-xs text-red-600">{errors.email.message}</p>
                )}
            </div>

            <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    className="h-11 w-full rounded-xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    {...register("password")}
                    placeholder="••••••"
                />
                {errors.password?.message && (
                    <p className="text-xs text-red-600">{errors.password.message}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={isSubmitting || pending}
                className="h-11 w-full rounded-xl bg-blue-600 text-white text-sm font-semibold shadow-[0_18px_40px_-28px_rgba(37,99,235,0.9)] transition hover:bg-blue-700 disabled:opacity-60"
            >
                {isSubmitting || pending ? "Logging in..." : "Log in"}
            </button>

            <div className="text-right text-sm">
                <Link href="/forgot-password" className="font-medium text-blue-600 hover:underline">
                    Forgot password?
                </Link>
            </div>

            <div className="mt-1 text-center text-sm text-slate-500 dark:text-slate-400">
                Don&apos;t have an account? <Link href="/register" className="font-semibold text-blue-600 hover:underline">Sign up</Link>
            </div>
        </form>
    );
}
