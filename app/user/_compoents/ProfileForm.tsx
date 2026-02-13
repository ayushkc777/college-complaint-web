"use client";

import type { FormEvent } from "react";
import { useState, useTransition } from "react";
import { updateUser } from "@/lib/api/auth";

type ProfileFormProps = {
  user: {
    id?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    username?: string;
    role?: string;
  } | null;
};

export default function ProfileForm({ user }: ProfileFormProps) {
  const [pending, startTransition] = useTransition();
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccess(null);
    setError(null);
    startTransition(async () => {
      try {
        if (!user?.id) {
          throw new Error("Missing user id");
        }
        const formData = new FormData(event.currentTarget);
        const response = await updateUser(user.id, formData);
        if (!response.success) {
          throw new Error(response.message || "Update failed");
        }
        setSuccess("Profile updated successfully.");
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Update failed");
      }
    });
  };

  return (
    <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">
      <label className="space-y-2 text-sm font-medium">
        <span className="text-slate-700 dark:text-slate-200">First name</span>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M4 21v-2a4 4 0 0 1 3-3.87" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </span>
          <input
            name="firstName"
            defaultValue={user?.firstName ?? ""}
            placeholder="First name"
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </label>
      <label className="space-y-2 text-sm font-medium">
        <span className="text-slate-700 dark:text-slate-200">Last name</span>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M4 21v-2a4 4 0 0 1 3-3.87" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </span>
          <input
            name="lastName"
            defaultValue={user?.lastName ?? ""}
            placeholder="Last name"
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </label>
      <label className="space-y-2 text-sm font-medium">
        <span className="text-slate-700 dark:text-slate-200">Email</span>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16v10H4z" />
              <path d="M4 7l8 6 8-6" />
            </svg>
          </span>
          <input
            type="email"
            name="email"
            defaultValue={user?.email ?? ""}
            placeholder="you@campus.edu"
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </label>
      <label className="space-y-2 text-sm font-medium">
        <span className="text-slate-700 dark:text-slate-200">Username</span>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="5" width="16" height="14" rx="2" />
              <path d="M8 9h8" />
              <path d="M8 13h5" />
            </svg>
          </span>
          <input
            name="username"
            defaultValue={user?.username ?? ""}
            placeholder="username"
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </label>
      <label className="space-y-2 text-sm font-medium">
        <span className="text-slate-700 dark:text-slate-200">Role</span>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6l7-3Z" />
            </svg>
          </span>
          <input
            name="role"
            defaultValue={user?.role ?? "user"}
            readOnly
            className="h-11 w-full rounded-2xl border border-blue-100 bg-blue-50 pl-10 pr-4 text-sm text-blue-700 outline-none dark:border-slate-800 dark:bg-slate-800 dark:text-blue-300"
          />
        </div>
      </label>
      <label className="md:col-span-2 space-y-2 text-sm font-medium">
        <span className="text-slate-700 dark:text-slate-200">Profile image</span>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16v10H4z" />
              <path d="M8 11l2 2 4-4 4 4" />
              <circle cx="8" cy="9" r="1.5" />
            </svg>
          </span>
          <input
            type="file"
            name="image"
            accept="image/*"
            className="w-full rounded-2xl border border-blue-100 bg-white pl-10 pr-4 py-2 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </label>
      {success && (
        <p className="md:col-span-2 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700 dark:border-slate-800 dark:bg-slate-800 dark:text-blue-300">
          {success}
        </p>
      )}
      {error && (
        <p className="md:col-span-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-rose-900/60 dark:bg-rose-900/30 dark:text-rose-200">
          {error}
        </p>
      )}
      <div className="md:col-span-2 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {pending ? "Saving..." : "Save changes"}
        </button>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Wire this form to a backend update endpoint when ready.
        </p>
      </div>
    </form>
  );
}
