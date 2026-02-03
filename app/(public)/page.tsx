export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] text-blue-500">
              College Complain
            </p>
            <h1 className="text-4xl font-semibold text-slate-900 dark:text-slate-100 sm:text-5xl">
              A campus complaint & resolution portal.
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300">
              Report issues, follow status updates, and connect with campus
              support in one place.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Use the header to sign in or create a new account.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
                Campus snapshot
              </p>
              <div className="grid gap-4">
                {[
                  { label: "Average response time", value: "24 hours" },
                  { label: "Cases resolved this month", value: "128" },
                  { label: "Active departments", value: "14" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800"
                  >
                    <p className="text-xs text-blue-500">{item.label}</p>
                    <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Track issues from submission to resolution with full
                transparency.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Submit complaints fast",
              body: "File issues in minutes with guided forms and categories.",
            },
            {
              title: "Get real-time updates",
              body: "Stay informed with status notifications and timelines.",
            },
            {
              title: "Built for campus teams",
              body: "Admins and staff can manage workloads efficiently.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {card.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{card.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
