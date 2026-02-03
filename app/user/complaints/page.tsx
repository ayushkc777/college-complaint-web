 "use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getComplaints } from "@/lib/api/complaints";

type Complaint = {
  _id: string;
  title: string;
  category: string;
  status: "open" | "in_review" | "resolved";
  createdAt?: string;
};

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    getComplaints()
      .then((response) => {
        if (mounted) {
          setComplaints(response?.data ?? []);
        }
      })
      .catch((err: Error) => {
        if (mounted) {
          setError(err.message || "Failed to load complaints");
        }
      });
    return () => {
      mounted = false;
    };
  }, []);
  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_20px_45px_-35px_rgba(30,64,175,0.45)] dark:border-slate-800 dark:bg-slate-900/90">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
            My complaints
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Track your submissions
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
            Review status updates and continue conversations with support.
          </p>
        </div>
        <Link
          href="/user/complaints/new"
          className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <span className="mr-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
          </span>
          File a complaint
        </Link>
      </div>

      <div className="grid gap-4">
        {complaints.map((item) => (
          <Link
            key={item._id}
            href={`/user/complaints/${item._id}`}
            className="rounded-3xl border border-blue-100 bg-white p-5 shadow-[0_18px_40px_-35px_rgba(30,64,175,0.4)] transition hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-600 dark:border-slate-800 dark:bg-slate-800 dark:text-blue-300">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M8 6h8" />
                      <path d="M8 10h8" />
                      <path d="M8 14h5" />
                      <rect x="5" y="3" width="14" height="18" rx="2" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {item._id} · {item.category}
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span
                  className={
                    "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold " +
                    (item.status === "resolved"
                      ? "bg-emerald-100 text-emerald-700"
                      : item.status === "in_review"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-blue-100 text-blue-700")
                  }
                >
                  {item.status === "in_review" ? "In review" : item.status === "resolved" ? "Resolved" : "Open"}
                </span>
                <p className="mt-1 text-xs text-slate-400">
                  {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ""}
                </p>
              </div>
            </div>
          </Link>
        ))}
        {complaints.length === 0 && (
          <div className="rounded-3xl border border-blue-100 bg-white p-6 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-400">
            {error ?? "No complaints yet. File your first complaint."}
          </div>
        )}
      </div>
    </div>
  );
}
