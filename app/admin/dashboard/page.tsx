export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400">Admin overview</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Campus operations dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
          Monitor complaints, response time, and team workload from one place.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Open cases", value: "18" },
          { label: "In review", value: "7" },
          { label: "Resolved", value: "142" },
          { label: "Avg response", value: "22h" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400">Team workload</p>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            {[
              { label: "Facilities", value: "8 active" },
              { label: "IT Services", value: "5 active" },
              { label: "Student Services", value: "4 active" },
            ].map((team) => (
              <div
                key={team.label}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/70"
              >
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {team.label}
                </span>
                <span>{team.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400">Today</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
            Priority actions
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/70">
              Review 3 new complaints awaiting assignment
            </li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/70">
              Follow up on overdue Facilities cases
            </li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/70">
              Approve 2 user access requests
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
