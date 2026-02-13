"use client";

import { useState } from "react";
import { updateUser } from "@/lib/api/auth";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [userId] = useState<string | null>(() => {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(/(?:^|; )user_data=([^;]*)/);
    if (!match) return null;
    try {
      const parsed = JSON.parse(decodeURIComponent(match[1])) as { _id?: string };
      return parsed._id ?? null;
    } catch {
      return null;
    }
  });
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
    setPasswordError(null);
    setPasswordSuccess(null);
    const next = newPassword.trim();
    const confirm = confirmPassword.trim();

    if (next || confirm) {
      if (!userId) {
        setPasswordError("Missing user session. Please log in again.");
        return;
      }
      if (next.length < 6) {
        setPasswordError("Password must be at least 6 characters.");
        return;
      }
      if (next !== confirm) {
        setPasswordError("Passwords do not match.");
        return;
      }
      const payload = new FormData();
      payload.append("password", next);
      updateUser(userId, payload)
        .then((response) => {
          if (!response.success) {
            throw new Error(response.message || "Password update failed");
          }
          setPasswordSuccess("Password updated successfully.");
          setCurrentPassword("");
          setNewPassword("");
          setConfirmPassword("");
        })
        .catch((err: Error) => {
          setPasswordError(err.message || "Password update failed.");
        });
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 py-8">
      <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_20px_45px_-35px_rgba(30,64,175,0.45)] dark:border-slate-800 dark:bg-slate-900/90">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
          Settings
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-600 dark:border-slate-800 dark:bg-slate-800 dark:text-blue-300">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a7.8 7.8 0 0 0 .1-6l-2.1.6a6 6 0 0 0-1.8-1L16 6a7.8 7.8 0 0 0-6 0l.4 2.6a6 6 0 0 0-1.8 1L6.5 9a7.8 7.8 0 0 0 .1 6l2.1-.6a6 6 0 0 0 1.8 1L10 18a7.8 7.8 0 0 0 6 0l-.4-2.6a6 6 0 0 0 1.8-1Z" />
            </svg>
          </span>
          Preferences
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
          Control notification preferences and account settings.
        </p>
      </div>

      <form
        onSubmit={submit}
        className="space-y-5 rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_18px_40px_-35px_rgba(30,64,175,0.4)] dark:border-slate-800 dark:bg-slate-900/90"
      >
        {saved && (
          <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Settings saved (frontend demo).
          </p>
        )}
        <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <label className="flex items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/60">
            <span className="inline-flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16v10H4z" />
                <path d="M4 7l8 6 8-6" />
              </svg>
              Email notifications
            </span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="flex items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/60">
            <span className="inline-flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M8 7h8" />
                <path d="M8 11h5" />
              </svg>
              SMS alerts
            </span>
            <input type="checkbox" />
          </label>
          <label className="flex items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/60">
            <span className="inline-flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16" />
                <path d="M4 10h16" />
                <path d="M4 14h10" />
              </svg>
              Weekly summary
            </span>
            <input type="checkbox" defaultChecked />
          </label>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-5 dark:border-slate-800 dark:bg-slate-800/60">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400">Security</p>
          <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Change password
          </h2>
          {passwordSuccess && (
            <p className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-900/30 dark:text-emerald-200">
              {passwordSuccess}
            </p>
          )}
          {passwordError && (
            <p className="mt-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700 dark:border-rose-900/60 dark:bg-rose-900/30 dark:text-rose-200">
              {passwordError}
            </p>
          )}
          <div className="mt-4 grid gap-3">
            <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              <span>Current password</span>
              <input
                type="password"
                name="currentPassword"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              <span>New password</span>
              <input
                type="password"
                name="newPassword"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              <span>Confirm new password</span>
              <input
                type="password"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              />
            </label>
          </div>
        </div>
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Save settings
        </button>
      </form>
    </div>
  );
}
