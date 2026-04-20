"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, ArrowRight, Shield, Users, Star } from "lucide-react";

export default function LoginPage() {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-white dark:bg-slate-950">
      {/* ── Left panel ── */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12
                      bg-gray-50 dark:bg-slate-900
                      border-r border-gray-100 dark:border-slate-800">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm font-display">RC</span>
          </div>
          <span className="font-bold text-lg font-display text-gray-900 dark:text-white">RecoveryCircle</span>
        </Link>

        {/* Center content */}
        <div className="flex-1 flex flex-col justify-center py-12 max-w-md">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest
                           text-indigo-600 dark:text-indigo-400 mb-4">
            Welcome Back
          </span>
          <h1 className="text-4xl font-black font-display text-gray-900 dark:text-white leading-tight mb-4">
            Your journey<br />
            <span className="gradient-text">continues here</span>
          </h1>
          <p className="text-gray-500 dark:text-slate-400 text-base leading-relaxed mb-10">
            Sign back in to access your meetings, check your KarmaCoins, and continue your certified recovery path.
          </p>

          <div className="space-y-3">
            {[
              { icon: Users, text: "50,000+ members supporting each other daily", color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-950/50 border-indigo-100 dark:border-indigo-900" },
              { icon: Shield, text: "HIPAA-conscious, end-to-end encrypted sessions", color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-50 dark:bg-teal-950/50 border-teal-100 dark:border-teal-900" },
              { icon: Star, text: "4.9/5 average member satisfaction rating", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-950/50 border-amber-100 dark:border-amber-900" },
            ].map(({ icon: Icon, text, color, bg }) => (
              <div key={text} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg ${bg} border flex items-center justify-center shrink-0`}>
                  <Icon size={15} className={color} />
                </div>
                <span className="text-sm text-gray-600 dark:text-slate-400">{text}</span>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="mt-8 card rounded-xl p-4">
            <div className="flex gap-0.5 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={12} className="text-amber-400 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-gray-600 dark:text-slate-300 italic">
              &quot;I log in every morning before my day starts. RecoveryCircle has become my anchor.&quot;
            </p>
            <div className="mt-2 text-xs text-gray-400 dark:text-slate-500">— Alex M., Recovery Visionary</div>
          </div>
        </div>

        <div className="text-xs text-gray-400 dark:text-slate-600">
          © {new Date().getFullYear()} RecoveryCircle, Inc.
        </div>
      </div>

      {/* ── Right panel: Form ── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="flex lg:hidden items-center gap-2 justify-center mb-8">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm font-display">RC</span>
            </div>
            <span className="font-bold text-lg font-display text-gray-900 dark:text-white">RecoveryCircle</span>
          </Link>

          <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white mb-1">Sign in</h2>
          <p className="text-sm text-gray-500 dark:text-slate-400 mb-7">
            New here?{" "}
            <Link href="/signup" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
              Create an account
            </Link>
          </p>

          {/* Google */}
          <button className="w-full flex items-center justify-center gap-3 py-2.5 rounded-lg
                             border border-gray-200 dark:border-slate-700
                             bg-white dark:bg-slate-900
                             text-gray-700 dark:text-slate-300 font-medium text-sm
                             hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors mb-5">
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 w-[18px] h-[18px]">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="divider mb-5">or continue with email</div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
                <input type="email" required placeholder="you@example.com"
                  value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="input-field pl-10" />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Password</label>
                <Link href="/forgot-password" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
                <input type={show ? "text" : "password"} required placeholder="••••••••"
                  value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                  className="input-field pl-10 pr-11" />
                <button type="button" onClick={() => setShow(!show)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 transition-colors">
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="w-4 h-4 accent-indigo-600 rounded" />
              <label htmlFor="remember" className="text-sm text-gray-500 dark:text-slate-400">Remember me for 30 days</label>
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full justify-center py-2.5 text-sm disabled:opacity-60 mt-1">
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="8"/>
                  </svg>
                  Signing in...
                </span>
              ) : (
                <>Sign In <ArrowRight size={15} /></>
              )}
            </button>
          </form>

          <div className="mt-7 pt-5 border-t border-gray-100 dark:border-slate-800
                          flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-gray-400 dark:text-slate-600">
            <Link href="/privacy" className="hover:text-gray-700 dark:hover:text-slate-400 transition-colors">Privacy Policy</Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-gray-700 dark:hover:text-slate-400 transition-colors">Terms</Link>
            <span>·</span>
            <Link href="/help" className="hover:text-gray-700 dark:hover:text-slate-400 transition-colors">Help</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
