import Link from "next/link";

const COMPLAINTS = [
  {
    id: "CMP-1042",
    title: "Library AC not working",
    category: "Facilities",
    status: "In review",
    date: "Jan 29, 2026",
  },
  {
    id: "CMP-1031",
    title: "Hostel Wi-Fi downtime",
    category: "IT Services",
    status: "Resolved",
    date: "Jan 25, 2026",
  },
  {
    id: "CMP-1018",
    title: "Cafeteria food quality",
    category: "Student Services",
    status: "Open",
    date: "Jan 18, 2026",
  },
];

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 py-8">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="absolute right-6 top-6 hidden h-24 w-24 rounded-full bg-blue-100/70 blur-2xl md:block dark:bg-blue-900/30" />
        <div className="absolute bottom-6 left-10 hidden h-28 w-28 rounded-full bg-emerald-100/60 blur-2xl md:block dark:bg-emerald-900/20" />
        <p className="text-xs uppercase tracking-[0.3em] text-blue-500">
          Student dashboard
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">
              Campus status at a glance
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-300">
              File issues, monitor responses, and see what’s happening on campus.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/user/complaints/new"
              className="inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              File a complaint
            </Link>
            <Link
              href="/user/complaints"
              className="inline-flex h-11 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              View all cases
            </Link>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            { label: "Open cases", value: "6", trend: "+2 this week", tone: "text-blue-600" },
            { label: "In review", value: "3", trend: "Avg 2 days", tone: "text-amber-600" },
            { label: "Resolved", value: "12", trend: "90% success", tone: "text-emerald-600" },
            { label: "Response SLA", value: "24h", trend: "On track", tone: "text-indigo-600" },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                {card.label}
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {card.value}
              </p>
              <p className={`mt-1 text-xs font-semibold ${card.tone}`}>{card.trend}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400">Case flow</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
            Weekly trends
          </h2>
          <div className="mt-4 space-y-3">
            {[
              { label: "Facilities", value: 68 },
              { label: "IT Services", value: 42 },
              { label: "Student Services", value: 25 },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{item.label}</span>
                  <span>{item.value}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-blue-600"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400">Response health</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
            Team performance
          </h2>
          <div className="mt-4 grid gap-3">
            {[
              { label: "Facilities", status: "On track" },
              { label: "IT Services", status: "Improving" },
              { label: "Student Services", status: "Stable" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-800/70"
              >
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {item.label}
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400">Next steps</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
            Keep your case moving
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/70">
              Upload evidence for CMP-2041
            </li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/70">
              Respond to Facilities team comment
            </li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/70">
              Review resolution note for CMP-1999
            </li>
          </ul>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
                Recent complaints
              </p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
                Latest activity
              </h2>
            </div>
            <Link
              href="/complaints"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View all
            </Link>
          </div>

          <div className="mt-5 space-y-4">
            {COMPLAINTS.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/70"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.id} · {item.category}
                  </p>
                </div>
                <div className="text-right">
                  <span
                    className={
                      "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold " +
                      (item.status === "Resolved"
                        ? "bg-emerald-100 text-emerald-700"
                        : item.status === "In review"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-blue-100 text-blue-700")
                    }
                  >
                    {item.status}
                  </span>
                  <p className="mt-1 text-xs text-slate-400">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
            Quick actions
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
            Stay on top of updates
          </h2>
          <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            {[
              { title: "Update profile", body: "Keep your contact details current.", href: "/user/profile" },
              { title: "Need help?", body: "Contact the student support team.", href: "/support" },
              { title: "Track complaints", body: "Get updates on every case.", href: "/user/complaints" },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70"
              >
                <p className="font-semibold text-slate-800 dark:text-slate-100">{item.title}</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {item.body}
                </p>
                <Link
                  href={item.href}
                  className="mt-3 inline-flex text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Open →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
