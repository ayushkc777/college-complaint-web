"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { deleteAdminUser, getAdminUsers } from "@/lib/api/admin";

type AdminUser = {
  _id: string;
  firstName?: string;
  lastName?: string;
  email: string;
  username?: string;
  role?: string;
};

type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

const DEFAULT_PAGINATION: Pagination = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [pagination, setPagination] = useState<Pagination>(DEFAULT_PAGINATION);
  const [search, setSearch] = useState<string>("");
  const [roleFilter, setRoleFilter] = useState<"all" | "admin" | "user">("all");

  const loadUsers = async (page = pagination.page) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getAdminUsers({ page, limit: pagination.limit });
      setUsers(response?.data ?? []);
      setPagination((prev) => ({
        page: response?.pagination?.page ?? page,
        limit: response?.pagination?.limit ?? prev.limit,
        total: response?.pagination?.total ?? response?.data?.length ?? 0,
        totalPages: response?.pagination?.totalPages ?? 1,
      }));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onDelete = async (id: string) => {
    const confirmed = window.confirm("Delete this user account?");
    if (!confirmed) return;

    try {
      await deleteAdminUser(id);
      await loadUsers(pagination.page);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to delete user");
    }
  };

  const changePage = (nextPage: number) => {
    if (nextPage < 1 || nextPage > pagination.totalPages) return;
    loadUsers(nextPage);
  };

  const filteredUsers = users.filter((user) => {
    const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ").toLowerCase();
    const email = user.email.toLowerCase();
    const username = (user.username ?? "").toLowerCase();
    const query = search.trim().toLowerCase();
    const matchesQuery =
      query.length === 0 ||
      fullName.includes(query) ||
      email.includes(query) ||
      username.includes(query);
    const matchesRole = roleFilter === "all" || (user.role ?? "user") === roleFilter;
    return matchesQuery && matchesRole;
  });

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
          { label: "Total users", value: String(pagination.total), tone: "bg-blue-50/70" },
          { label: "Page", value: String(pagination.page), tone: "bg-blue-100/60" },
          { label: "Total pages", value: String(pagination.totalPages), tone: "bg-amber-50" },
        ].map((card) => (
          <div
            key={card.label}
            className={
              "rounded-3xl border border-blue-100 p-5 shadow-[0_20px_40px_-32px_rgba(30,64,175,0.4)] dark:border-slate-800 dark:bg-slate-900/90 " +
              card.tone
            }
          >
            <p className="text-xs uppercase tracking-[0.3em] text-blue-400">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/40 p-4 dark:border-slate-800 dark:bg-slate-900/70">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search name, email, username"
          className="h-10 min-w-[220px] flex-1 rounded-xl border border-blue-100 bg-white px-3 text-sm text-slate-900 outline-none focus:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        />
        <select
          value={roleFilter}
          onChange={(event) =>
            setRoleFilter(event.target.value as "all" | "admin" | "user")
          }
          className="h-10 rounded-xl border border-blue-100 bg-white px-3 text-sm text-slate-900 outline-none focus:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <option value="all">All roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white dark:border-slate-800 dark:bg-slate-900/90">
        <div className="grid grid-cols-[1.2fr_1.6fr_0.7fr_0.6fr_1fr] gap-4 border-b border-blue-100 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 dark:border-slate-800">
          <span>User</span>
          <span>Email</span>
          <span>Role</span>
          <span>Status</span>
          <span className="text-right">Action</span>
        </div>
        <div className="divide-y divide-blue-50 dark:divide-slate-800">
          {filteredUsers.map((user) => (
            <div
              key={user._id}
              className="grid grid-cols-[1.2fr_1.6fr_0.7fr_0.6fr_1fr] gap-4 px-6 py-4 text-sm"
            >
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {[user.firstName, user.lastName].filter(Boolean).join(" ") ||
                    user.username ||
                    "User"}
                </p>
                <p className="text-xs text-slate-400">{user._id}</p>
              </div>
              <p className="text-slate-600 dark:text-slate-300">{user.email}</p>
              <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600 dark:border-slate-800 dark:bg-slate-800 dark:text-blue-300">
                {user.role ?? "user"}
              </span>
              <span className="inline-flex w-fit items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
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
                <button
                  type="button"
                  onClick={() => onDelete(user._id)}
                  className="text-red-500 hover:text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {(filteredUsers.length === 0 || error || loading) && (
            <div className="px-6 py-10 text-sm text-slate-500 dark:text-slate-400">
              {loading
                ? "Loading users..."
                : error ?? "No users match your current filter on this page."}
            </div>
          )}
        </div>
        <div className="flex items-center justify-between border-t border-blue-100 px-6 py-4 text-sm dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-300">
            Showing page {pagination.page} of {pagination.totalPages}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => changePage(pagination.page - 1)}
              disabled={pagination.page <= 1 || loading}
              className="rounded-xl border border-blue-100 px-4 py-2 text-blue-600 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => changePage(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages || loading}
              className="rounded-xl border border-blue-100 px-4 py-2 text-blue-600 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
