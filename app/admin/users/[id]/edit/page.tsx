"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import EditUserForm from "./EditUserForm";
import { getAdminUserById } from "@/lib/api/admin";

type AdminUser = {
  _id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  username?: string;
  role?: string;
};

export default function AdminUserEditPage() {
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
            Edit profile
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Edit User: {params?.id ?? "--"}
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
            {error ?? "Update campus account details and access settings."}
          </p>
        </div>
        <Link
          href={`/admin/users/${params?.id}`}
          className="inline-flex h-11 items-center justify-center rounded-full border border-blue-100 bg-white px-5 text-sm font-semibold text-blue-600 transition hover:border-blue-200 hover:text-blue-700"
        >
          View User
        </Link>
      </div>

      <EditUserForm user={user} />
    </div>
  );
}
