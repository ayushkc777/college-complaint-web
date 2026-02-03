"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/complaints", label: "Complaints" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/users/create", label: "Create User" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:flex dark:border-slate-800 dark:bg-slate-900">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <span className="text-sm font-semibold tracking-[0.2em]">CC</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
              Campus Admin
            </p>
            <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">Admin Console</p>
          </div>
        </div>
        <div className="h-px w-full bg-blue-100 dark:bg-slate-800" />
      </div>
      <nav className="flex flex-col gap-2">
        {NAV_LINKS.map((link) => {
          const active = pathname?.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={
                "flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition " +
                (active
                  ? "border-blue-200 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-blue-400")
              }
            >
              {link.label}
              <span className="text-xs">→</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-2xl border border-dashed border-blue-200 bg-blue-50/70 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
        <p className="font-semibold text-slate-900 dark:text-slate-100">System status</p>
        <p>All campus services responsive.</p>
      </div>
    </aside>
  );
}
