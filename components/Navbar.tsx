import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      <Link href="/" className="flex items-center gap-2 text-2xl font-black text-blue-600 tracking-tighter">
        <ShieldCheck size={28} /> CampusSafe
      </Link>
      <div className="flex gap-8 items-center">
        <Link href="/login" className="text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors">
          Sign In
        </Link>
        <Link href="/register" className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all">
          Join Portal
        </Link>
      </div>
    </nav>
  );
}