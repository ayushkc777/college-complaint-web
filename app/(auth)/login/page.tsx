"use client";

import LoginForm from "../_components/LoginForm";

export default function Page() {
    return (
        <div className="space-y-8 w-full">
            <div className="flex items-start justify-between gap-6">
                <div className="space-y-3">
                    <p className="text-xs uppercase tracking-[0.3em] text-blue-500">College Complain</p>
                    <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">Student & Staff Login</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-300">Access your complaint dashboard and campus updates.</p>
                </div>
                <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-blue-300">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6l7-3Z" />
                    </svg>
                </div>
            </div>
            <LoginForm />
        </div>
    );
}
