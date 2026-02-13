"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getAdminUserById } from "@/lib/api/admin";

type AdminUser = {
  _id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  username?: string;
  role?: string;
};

export default function AdminUserDetailPage() {
  const params = useParams<{ id: string }>();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!params?.id) return;
    let mounted = true;
    getAdminUserById(params.id)
      .then((response) => {
        if (mounted) {
          setUser(response?.data ?? null);
        }
      })
      .catch((err: Error) => {
        if (mounted) {
          setError(err.message || "Failed to fetch user");
        }
      });
    return () => {
      mounted = false;
    };
  }, [params?.id]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-blue-400">
            User profile
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            User ID: {params?.id ?? "--"}
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
            {user
              ? "Profile overview for the campus complaint portal."
              : error ?? "User record not found."}
          </p>
        </div>
        <Link
          href={`/admin/users/${params?.id}/edit`}
          className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Edit User
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {[
          {
            label: "Full name",
            value:
              user
                ? [user.firstName, user.lastName].filter(Boolean).join(" ") || user.username
                : "--",
          },
          { label: "Email", value: user?.email ?? "--" },
          { label: "Role", value: user?.role ?? "user" },
          { label: "Status", value: "Active" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-3xl border border-blue-100 bg-white p-5 shadow-[0_18px_35px_-30px_rgba(30,64,175,0.45)] dark:border-slate-800 dark:bg-slate-900/90"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
              {item.label}
            </p>
            <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-blue-100 bg-blue-50/60 p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
          Access notes
        </p>
        <p className="mt-3">
          Add audit logs, reset options, and account health metrics here.
        </p>
      </div>
    </div>
  );
}
