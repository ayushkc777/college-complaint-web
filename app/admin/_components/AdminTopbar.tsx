"use client";

import Link from "next/link";
import { useState } from "react";
import { handleLogout } from "@/lib/actions/auth-action";

export default function AdminTopbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="rounded-3xl border border-slate-200 bg-white px-6 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-blue-400">
            College Complain
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Admin Operations
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/user/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-full border border-blue-100 bg-white px-4 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            Switch to User
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex h-10 items-center justify-center rounded-full bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Logout
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-white text-slate-600 transition hover:border-blue-200 hover:text-blue-600 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? "×" : "≡"}
          </button>
        </div>
      </div>
      {open && (
        <div className="mt-4 flex flex-col gap-2 lg:hidden">
          <Link
            href="/admin/dashboard"
            className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            Dashboard
          </Link>
          <Link
            href="/admin/complaints"
            className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            Complaints
          </Link>
          <Link
            href="/admin/users"
            className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            Users
          </Link>
          <Link
            href="/admin/users/create"
            className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            Create User
          </Link>
        </div>
      )}
    </header>
  );
}
