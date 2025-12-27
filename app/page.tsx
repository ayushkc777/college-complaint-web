import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
      <div className="max-w-2xl bg-white p-12 rounded-2xl shadow-xl border border-slate-100">
        <h1 className="text-4xl font-extrabold text-blue-900 mb-4 tracking-tight">
          College <span className="text-blue-600">Complaint</span> System
        </h1>
        <p className="text-slate-600 text-lg mb-8 leading-relaxed">
          A formal, secure platform for students to report grievances, 
          track resolution status, and ensure campus accountability.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/login" 
            className="bg-blue-600 text-white px-10 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md shadow-blue-200"
          >
            Portal Login
          </Link>
          <Link 
            href="/register" 
            className="bg-white border-2 border-slate-200 text-slate-700 px-10 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-all"
          >
            New Student?
          </Link>
        </div>
      </div>
    </main>
  );
}
