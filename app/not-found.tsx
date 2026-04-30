import Link from "next/link";
import { ArrowLeft, Home, Calendar, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 dot-bg opacity-40 dark:opacity-60 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full
                      bg-indigo-100 dark:bg-indigo-950/50 blur-3xl opacity-50 pointer-events-none" />

      {/* Broken circle graphic */}
      <div className="relative mb-10 select-none">
        <div className="relative w-48 h-48 mx-auto">
          {/* Outer broken ring */}
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <circle cx="100" cy="100" r="88"
              stroke="url(#ringGrad)" strokeWidth="6"
              strokeDasharray="380 100" strokeDashoffset="-20"
              strokeLinecap="round" />
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6366f1" />
                <stop offset="1" stopColor="#14b8a6" />
              </linearGradient>
            </defs>
          </svg>

          {/* 404 in center */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-black font-display gradient-text leading-none">404</span>
            <span className="text-xs font-medium text-gray-400 dark:text-slate-500 mt-1 tracking-widest uppercase">
              Lost
            </span>
          </div>
        </div>

        {/* Small floating badge */}
        <div className="absolute -bottom-2 -right-4 bg-white dark:bg-slate-900
                        border border-gray-100 dark:border-slate-800 rounded-xl
                        px-3 py-2 shadow-lg flex items-center gap-2 animate-float">
          <span className="text-lg">🧭</span>
          <span className="text-xs font-semibold text-gray-700 dark:text-slate-300">Off the path</span>
        </div>
      </div>

      {/* Text */}
      <div className="text-center max-w-md relative z-10 mb-10">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
          This meeting room doesn&apos;t exist
        </h1>
        <p className="text-gray-500 dark:text-slate-400 leading-relaxed">
          The page you&apos;re looking for has moved, been removed, or never existed.
          Recovery is about finding your way back — let&apos;s get you there.
        </p>
      </div>

      {/* Action links */}
      <div className="flex flex-col sm:flex-row gap-3 relative z-10 mb-10">
        <Link href="/" className="btn-primary px-6 py-2.5 gap-2">
          <Home size={15} /> Back to Home
        </Link>
        <Link href="/#meetings" className="btn-outline px-6 py-2.5 gap-2">
          <Calendar size={15} /> Browse Meetings
        </Link>
        <Link href="/#certifications" className="btn-outline px-6 py-2.5 gap-2">
          <BookOpen size={15} /> Certifications
        </Link>
      </div>

      {/* Quick links */}
      <div className="relative z-10 flex items-center gap-2 text-sm">
        <ArrowLeft size={14} className="text-gray-400 dark:text-slate-500" />
        <span className="text-gray-400 dark:text-slate-500">Or try:</span>
        <Link href="/login" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">Sign In</Link>
        <span className="text-gray-300 dark:text-slate-700">·</span>
        <Link href="/signup" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">Create Account</Link>
      </div>

      {/* Footer note */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-300 dark:text-slate-700 whitespace-nowrap">
        © 2026 RecoveryCircle, Inc.
      </div>
    </div>
  );
}
