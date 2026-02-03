"use client";

import { useState } from "react";
import { createComplaint } from "@/lib/api/complaints";

export default function NewComplaintPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(false);
    setError(null);
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    createComplaint(formData)
      .then((response) => {
        if (!response.success) {
          throw new Error(response.message || "Submission failed");
        }
        setSubmitted(true);
        event.currentTarget.reset();
      })
      .catch((err: Error) => {
        setError(err.message || "Submission failed");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 py-8">
      <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_20px_45px_-35px_rgba(30,64,175,0.45)] dark:border-slate-800 dark:bg-slate-900/90">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
          New complaint
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-600 dark:border-slate-800 dark:bg-slate-800 dark:text-blue-300">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
          </span>
          Submit an issue
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
          Provide clear details so campus teams can respond quickly.
        </p>
      </div>

      <form
        onSubmit={submit}
        className="space-y-5 rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_18px_40px_-35px_rgba(30,64,175,0.4)] dark:border-slate-800 dark:bg-slate-900/90"
      >
        {submitted && (
          <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Complaint submitted successfully.
          </p>
        )}
        {error && (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}
        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Issue title</span>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 6h8" />
                <path d="M8 10h8" />
                <path d="M8 14h5" />
                <rect x="5" y="3" width="14" height="18" rx="2" />
              </svg>
            </span>
            <input
              name="title"
              className="h-11 w-full rounded-2xl border border-blue-100 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              placeholder="Broken projector in Hall B"
              required
            />
          </div>
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Category</span>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16" />
                <path d="M7 12h10" />
                <path d="M10 18h4" />
              </svg>
            </span>
            <select name="category" className="h-11 w-full rounded-2xl border border-blue-100 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
              <option>Facilities</option>
              <option>IT Services</option>
              <option>Student Services</option>
              <option>Security</option>
              <option>Academics</option>
            </select>
          </div>
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Location</span>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s7-5.33 7-11a7 7 0 0 0-14 0c0 5.67 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <input
              name="location"
              className="h-11 w-full rounded-2xl border border-blue-100 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              placeholder="Hall B, Room 204"
            />
          </div>
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Description</span>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-4 text-blue-400">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 6h14" />
                <path d="M5 10h14" />
                <path d="M5 14h10" />
              </svg>
            </span>
            <textarea
              name="description"
              rows={5}
              className="w-full rounded-2xl border border-blue-100 bg-white pl-10 pr-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              placeholder="Provide details about the issue, time observed, and impact."
            />
          </div>
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Attach photo (optional)</span>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16v10H4z" />
                <path d="M8 11l2 2 4-4 4 4" />
                <circle cx="8" cy="9" r="1.5" />
              </svg>
            </span>
            <input
              name="image"
              type="file"
              className="w-full rounded-2xl border border-blue-100 bg-white pl-10 pr-4 py-2 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </label>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            {loading ? "Submitting..." : "Submit complaint"}
          </button>
          <button
            type="reset"
            className="inline-flex h-11 items-center justify-center rounded-full border border-blue-100 bg-white px-6 text-sm font-semibold text-blue-600 transition hover:border-blue-200 hover:text-blue-700"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
