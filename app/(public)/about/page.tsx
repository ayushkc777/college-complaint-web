export default function Page() {
    return (
        <div className="min-h-screen bg-white dark:bg-slate-950">
            <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="space-y-6">
                    <p className="text-xs uppercase tracking-[0.3em] text-blue-500">
                        About College Complain
                    </p>
                    <h1 className="text-4xl font-semibold text-slate-900 dark:text-slate-100">
                        A safer, faster way to resolve campus issues.
                    </h1>
                    <p className="text-base text-slate-600 dark:text-slate-300">
                        College Complain helps students and staff report issues, track progress,
                        and collaborate with campus teams to deliver timely resolutions.
                    </p>
                </div>
                <div className="mt-12 grid gap-6 md:grid-cols-2">
                    {[
                        {
                            title: "Our mission",
                            body: "Create a transparent feedback loop so every complaint reaches the right team.",
                        },
                        {
                            title: "Our approach",
                            body: "Structured workflows, clear accountability, and real-time updates.",
                        },
                    ].map((card) => (
                        <div
                            key={card.title}
                            className="rounded-3xl border border-blue-100 bg-blue-50/50 p-6 dark:border-slate-800 dark:bg-slate-900/80"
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
