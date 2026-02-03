"use client";

import RegisterForm from "../_components/RegisterForm";

export default function Page() {
    return (
        <div className="space-y-8 w-full">
            <div className="flex flex-wrap items-start justify-between gap-8">
                <div className="max-w-xl space-y-3">
                    <p className="text-xs uppercase tracking-[0.3em] text-blue-500">College Complain</p>
                    <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">Register for Campus Support</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-300">Create your account to report issues, follow case progress, and receive campus updates.</p>
                </div>
            </div>

            <div className="rounded-3xl border border-blue-100 bg-white p-8 shadow-[0_20px_45px_-35px_rgba(30,64,175,0.55)] dark:border-slate-800 dark:bg-slate-900/90">
                <RegisterForm />
            </div>
        </div>
    );
}
