import Link from "next/link";

const COMPLAINTS = [
  {
    id: "CMP-2041",
    title: "Broken projector in Hall B",
    reporter: "Asha Kumar",
    status: "In review",
    category: "Facilities",
  },
  {
    id: "CMP-2022",
    title: "Wi-Fi outage in hostel block",
    reporter: "Marcus Lee",
    status: "Open",
    category: "IT Services",
  },
  {
    id: "CMP-1999",
    title: "Cafeteria seating shortage",
    reporter: "Sarah Ng",
    status: "Resolved",
    category: "Student Services",
  },
];

export default function AdminComplaintsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-blue-400">
            Complaints desk
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Manage complaints
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
            Review incoming cases and assign them to campus teams.
          </p>
        </div>
        <Link
          href="/admin/users"
          className="inline-flex h-11 items-center justify-center rounded-full border border-blue-100 bg-white px-5 text-sm font-semibold text-blue-600 transition hover:border-blue-200 hover:text-blue-700"
        >
          View users
        </Link>
      </div>

      <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white dark:border-slate-800 dark:bg-slate-900/90">
        <div className="grid grid-cols-[1.4fr_1fr_0.8fr_0.6fr_0.6fr] gap-4 border-b border-blue-100 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 dark:border-slate-800">
          <span>Complaint</span>
          <span>Reporter</span>
          <span>Category</span>
          <span>Status</span>
          <span className="text-right">Action</span>
        </div>
        <div className="divide-y divide-blue-50 dark:divide-slate-800">
          {COMPLAINTS.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[1.4fr_1fr_0.8fr_0.6fr_0.6fr] gap-4 px-6 py-4 text-sm"
            >
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{item.title}</p>
                <p className="text-xs text-slate-400">{item.id}</p>
              </div>
              <p className="text-slate-600 dark:text-slate-300">{item.reporter}</p>
              <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600 dark:border-slate-800 dark:bg-slate-800 dark:text-blue-300">
                {item.category}
              </span>
              <span
                className={
                  "inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold " +
                  (item.status === "Resolved"
                    ? "bg-emerald-100 text-emerald-700"
                    : item.status === "In review"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-blue-100 text-blue-700")
                }
              >
                {item.status}
              </span>
              <div className="flex justify-end">
                <button className="text-xs font-semibold uppercase tracking-wide text-slate-500 hover:text-blue-600 dark:text-slate-300">
                  Review
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
