"use client";

import { useState, useTransition } from "react";
import { updateAdminUser } from "@/lib/api/admin";

type AdminUser = {
  _id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  username?: string;
  role?: string;
};

type EditUserFormProps = {
  user: AdminUser | null;
};

export default function EditUserForm({ user }: EditUserFormProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      try {
        if (!user?._id) {
          throw new Error("User not loaded");
        }
        const response = await updateAdminUser(user._id, formData);
        if (!response.success) {
          throw new Error(response.message || "Update failed");
        }
        setSuccess("User updated successfully.");
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Update failed");
      }
    });
  };

  return (
    <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">
      {error && (
        <p className="md:col-span-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-rose-900/60 dark:bg-rose-900/30 dark:text-rose-200">
          {error}
        </p>
      )}
      {success && (
        <p className="md:col-span-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-900/30 dark:text-emerald-200">
          {success}
        </p>
      )}

      {[
        {
          label: "First name",
          name: "firstName",
          defaultValue: user?.firstName ?? "",
        },
        {
          label: "Last name",
          name: "lastName",
          defaultValue: user?.lastName ?? "",
        },
        { label: "Email", name: "email", type: "email", defaultValue: user?.email ?? "" },
        { label: "Username", name: "username", defaultValue: user?.username ?? "" },
      ].map((field) => (
        <label key={field.name} className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>{field.label}</span>
          <input
            name={field.name}
            type={field.type ?? "text"}
            defaultValue={field.defaultValue}
            className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </label>
      ))}

      <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
        <span>Role</span>
        <select
          name="role"
          defaultValue={user?.role ?? "user"}
          className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </label>

      <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
        <span>New password (optional)</span>
        <input
          name="password"
          type="password"
          className="h-11 w-full rounded-2xl border border-blue-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        />
      </label>

      <label className="md:col-span-2 space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
        <span>Profile image</span>
        <input
          name="image"
          type="file"
          accept="image/*"
          className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        />
      </label>

      <div className="md:col-span-2 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending || !user}
          className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {pending ? "Saving..." : "Save changes"}
        </button>
        <button
          type="reset"
          className="inline-flex h-11 items-center justify-center rounded-full border border-blue-100 bg-white px-6 text-sm font-semibold text-blue-600 transition hover:border-blue-200 hover:text-blue-700"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
