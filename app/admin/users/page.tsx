"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getAdminUsers } from "@/lib/api/admin";

type AdminUser = {
  _id: string;
  firstName?: string;
  lastName?: string;
  email: string;
  username?: string;
  role?: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    getAdminUsers()
      .then((response) => {
        if (mounted) {
          setUsers(response?.data ?? []);
        }
      })
      .catch((err: Error) => {
        if (mounted) {
          setError(err.message || "Failed to fetch users");
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-blue-400">
            Campus Directory
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            User Management
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
            Manage student and staff access across the complaint portal.
          </p>
        </div>
        <Link
          href="/admin/users/create"
          className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Create User
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Active users", value: String(users.length), tone: "bg-blue-50/70" },
          { label: "Pending approvals", value: "48", tone: "bg-blue-100/60" },
          { label: "Flagged accounts", value: "12", tone: "bg-amber-50" },
        ].map((card) => (
          <div
            key={card.label}
            className={
              "rounded-3xl border border-blue-100 p-5 shadow-[0_20px_40px_-32px_rgba(30,64,175,0.4)] dark:border-slate-800 dark:bg-slate-900/90 " +
              card.tone
            }
          >
            <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
              {card.label}
            </p>
            <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white dark:border-slate-800 dark:bg-slate-900/90">
        <div className="grid grid-cols-[1.2fr_1.6fr_0.7fr_0.6fr_0.8fr] gap-4 border-b border-blue-100 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 dark:border-slate-800">
          <span>User</span>
          <span>Email</span>
          <span>Role</span>
          <span>Status</span>
          <span className="text-right">Action</span>
        </div>
        <div className="divide-y divide-blue-50 dark:divide-slate-800">
          {users.map((user) => (
            <div
              key={user._id}
              className="grid grid-cols-[1.2fr_1.6fr_0.7fr_0.6fr_0.8fr] gap-4 px-6 py-4 text-sm"
            >
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {[user.firstName, user.lastName].filter(Boolean).join(" ") || user.username || "User"}
                </p>
                <p className="text-xs text-slate-400">{user._id}</p>
              </div>
              <p className="text-slate-600 dark:text-slate-300">{user.email}</p>
              <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600 dark:border-slate-800 dark:bg-slate-800 dark:text-blue-300">
                {user.role ?? "user"}
              </span>
              <span
                className={
                  "inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold " +
                  "bg-emerald-100 text-emerald-700"
                }
              >
                Active
              </span>
              <div className="flex justify-end gap-3 text-xs font-semibold uppercase tracking-wide">
                <Link
                  href={`/admin/users/${user._id}`}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-300"
                >
                  View
                </Link>
                <Link
                  href={`/admin/users/${user._id}/edit`}
                  className="text-slate-500 hover:text-blue-600 dark:text-slate-300"
                >
                  Edit
                </Link>
              </div>
            </div>
          ))}
          {users.length === 0 && (
            <div className="px-6 py-10 text-sm text-slate-500 dark:text-slate-400">
              {error ?? "No users found. Create a new user to get started."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
