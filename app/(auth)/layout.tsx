export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <section className="min-h-screen bg-slate-50 dark:bg-slate-950">
            <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-blue-200/60 blur-3xl" />
                    <div className="absolute bottom-10 right-10 h-52 w-52 rounded-full bg-blue-300/50 blur-3xl" />
                </div>
                <div className="relative w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-10 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    {children}
                </div>
            </div>
        </section>
    );
}
