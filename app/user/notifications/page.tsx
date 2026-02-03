const NOTIFICATIONS = [
  {
    id: "N-104",
    title: "Complaint CMP-2041 moved to In Review",
    time: "2 hours ago",
  },
  {
    id: "N-101",
    title: "Facilities team requested more details",
    time: "1 day ago",
  },
  {
    id: "N-97",
    title: "Complaint CMP-1999 resolved",
    time: "3 days ago",
  },
];

export default function NotificationsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 py-8">
      <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-[0_20px_45px_-35px_rgba(30,64,175,0.45)] dark:border-slate-800 dark:bg-slate-900/90">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
          Notifications
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-600 dark:border-slate-800 dark:bg-slate-800 dark:text-blue-300">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 7h18s-3 0-3-7" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </span>
          Campus updates
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
          Stay informed about your complaints and responses.
        </p>
      </div>

      <div className="space-y-3">
        {NOTIFICATIONS.map((note) => (
          <div
            key={note.id}
            className="rounded-2xl border border-blue-100 bg-white px-5 py-4 text-sm shadow-[0_15px_35px_-30px_rgba(30,64,175,0.4)] dark:border-slate-800 dark:bg-slate-900/90"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-600 dark:border-slate-800 dark:bg-slate-800 dark:text-blue-300">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{note.title}</p>
                <p className="mt-1 text-xs text-slate-400">{note.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
