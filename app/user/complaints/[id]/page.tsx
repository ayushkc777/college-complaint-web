 "use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getComplaintById } from "@/lib/api/complaints";

type Complaint = {
  _id: string;
  title: string;
  category: string;
  location?: string;
  description: string;
  status: "open" | "in_review" | "resolved";
  createdAt?: string;
};

export default function ComplaintDetailPage() {
  const params = useParams<{ id: string }>();
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!params?.id) return;
    let mounted = true;
    getComplaintById(params.id)
      .then((response) => {
        if (mounted) {
          setComplaint(response?.data ?? null);
        }
      })
      .catch((err: Error) => {
        if (mounted) {
          setError(err.message || "Failed to load complaint");
        }
      });
    return () => {
      mounted = false;
    };
  }, [params?.id]);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 py-8">
      <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_20px_45px_-35px_rgba(30,64,175,0.45)] dark:border-slate-800 dark:bg-slate-900/90">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
          Complaint detail
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-600 dark:border-slate-800 dark:bg-slate-800 dark:text-blue-300">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="5" y="3" width="14" height="18" rx="2" />
              <path d="M8 7h8" />
              <path d="M8 11h8" />
              <path d="M8 15h5" />
            </svg>
          </span>
          Case {params?.id ?? "--"}
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
          {complaint ? (
            <>
              Current status:{" "}
              <span className="font-semibold text-blue-600">
                {complaint.status === "in_review"
                  ? "In review"
                  : complaint.status === "resolved"
                  ? "Resolved"
                  : "Open"}
              </span>
            </>
          ) : (
            error ?? "Loading..."
          )}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {[
          { label: "Category", value: complaint?.category ?? "--" },
          { label: "Location", value: complaint?.location ?? "--" },
          {
            label: "Submitted",
            value: complaint?.createdAt
              ? new Date(complaint.createdAt).toLocaleDateString()
              : "--",
          },
          { label: "Assigned team", value: "Campus Facilities" },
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

      <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_18px_35px_-30px_rgba(30,64,175,0.45)] dark:border-slate-800 dark:bg-slate-900/90">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
          Description
        </p>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          {complaint?.description ?? "No description available."}
        </p>
      </div>

      <div className="rounded-3xl border border-blue-100 bg-blue-50/60 p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
          Timeline
        </p>
        <ul className="mt-3 space-y-2">
          <li>Jan 30, 2026 · Complaint submitted</li>
          <li>Jan 31, 2026 · Assigned to Facilities team</li>
          <li>Feb 1, 2026 · Technician scheduled</li>
        </ul>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/user/complaints"
          className="inline-flex h-11 items-center justify-center rounded-full border border-blue-100 bg-white px-6 text-sm font-semibold text-blue-600 transition hover:border-blue-200 hover:text-blue-700"
        >
          Back to list
        </Link>
        <Link
          href="/support"
          className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Contact support
        </Link>
      </div>
    </div>
  );
}
