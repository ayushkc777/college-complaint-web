export default function SupportPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-500">
            Campus Support
          </p>
          <h1 className="text-4xl font-semibold text-slate-900 dark:text-slate-100">
            Contact the support desk
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Reach out for urgent issues or follow-up questions about your
            complaints.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            { label: "Email", value: "support@collegecomplain.edu" },
            { label: "Phone", value: "+1 (555) 014-2233" },
            { label: "Office", value: "Student Services, Room 102" },
            { label: "Hours", value: "Mon–Fri · 9:00 AM – 6:00 PM" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-blue-100 bg-blue-50/60 p-6 dark:border-slate-800 dark:bg-slate-900/80"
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
      </section>
    </div>
  );
}
