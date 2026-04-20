"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, CheckCircle, Coins } from "lucide-react";

const strengthLevels = [
  { label: "Weak", color: "bg-rose-500" },
  { label: "Fair", color: "bg-amber-400" },
  { label: "Good", color: "bg-yellow-400" },
  { label: "Strong", color: "bg-emerald-500" },
];

function getStrength(p: string) {
  if (!p) return -1;
  if (p.length < 6) return 0;
  if (p.length < 8) return 1;
  if (p.length < 10) return 2;
  return 3;
}

export default function SignupPage() {
  const [showPw, setShowPw] = useState(false);
  const [showCf, setShowCf] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", agree: false });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const strength = getStrength(form.password);
  const match = form.confirm.length > 0 && form.password === form.confirm;
  const mismatch = form.confirm.length > 0 && form.password !== form.confirm;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mismatch) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1600));
    setLoading(false);
    setDone(true);
  };

  return (
    <div className="min-h-screen flex bg-white dark:bg-slate-950">
      {/* ── Left panel ── */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12
                      bg-gray-50 dark:bg-slate-900
                      border-r border-gray-100 dark:border-slate-800">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm font-display">RC</span>
          </div>
          <span className="font-bold text-lg font-display text-gray-900 dark:text-white">RecoveryCircle</span>
        </Link>

        <div className="flex-1 flex flex-col justify-center py-12 max-w-md">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest
                           text-teal-600 dark:text-teal-400 mb-4">
            <Coins size={13} /> Join Today — It&apos;s Free
          </span>
          <h1 className="text-4xl font-black font-display text-gray-900 dark:text-white leading-tight mb-4">
            Begin your<br />
            <span className="gradient-text">recovery journey</span>
          </h1>
          <p className="text-gray-500 dark:text-slate-400 leading-relaxed mb-8">
            Create your free account and join America&apos;s most compassionate recovery community. No cost to join, no judgment.
          </p>

          <ul className="space-y-3 mb-8">
            {[
              "100 free KarmaCoins on sign-up",
              "Access to 200+ weekly meetings",
              "Start your certification journey",
              "Join 50,000+ members nationwide",
            ].map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <CheckCircle size={16} className="text-teal-500 shrink-0" />
                <span className="text-sm text-gray-600 dark:text-slate-300">{p}</span>
              </li>
            ))}
          </ul>

          {/* Bonus card */}
          <div className="card rounded-xl p-4 border-amber-200 dark:border-amber-900/60
                          bg-amber-50 dark:bg-amber-950/20 flex items-center gap-3">
            <span className="text-2xl">🎁</span>
            <div>
              <div className="text-sm font-bold text-gray-900 dark:text-white">New Member Bonus</div>
              <div className="text-xs text-gray-500 dark:text-slate-400">
                Get <span className="text-amber-600 dark:text-amber-400 font-bold">100 free KarmaCoins</span> instantly on sign-up.
              </div>
            </div>
          </div>
        </div>

        <div className="text-xs text-gray-400 dark:text-slate-600">© {new Date().getFullYear()} RecoveryCircle, Inc.</div>
      </div>

      {/* ── Right panel: Form ── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-md py-8">
          {/* Mobile logo */}
          <Link href="/" className="flex lg:hidden items-center gap-2 justify-center mb-8">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm font-display">RC</span>
            </div>
            <span className="font-bold text-lg font-display text-gray-900 dark:text-white">RecoveryCircle</span>
          </Link>

          {done ? (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50
                              border border-emerald-100 dark:border-emerald-900
                              flex items-center justify-center mx-auto mb-5">
                <CheckCircle size={28} className="text-emerald-500" />
              </div>
              <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white mb-2">Welcome to the Circle!</h2>
              <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">
                Your account is ready. Check your email to verify and claim your{" "}
                <span className="text-amber-600 dark:text-amber-400 font-bold">100 KarmaCoins</span>.
              </p>
              <Link href="/login" className="btn-primary w-full justify-center py-2.5">
                Sign In <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white mb-1">Create account</h2>
              <p className="text-sm text-gray-500 dark:text-slate-400 mb-7">
                Already a member?{" "}
                <Link href="/login" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Sign in</Link>
              </p>

              {/* Google */}
              <button className="w-full flex items-center justify-center gap-3 py-2.5 rounded-lg
                                 border border-gray-200 dark:border-slate-700
                                 bg-white dark:bg-slate-900
                                 text-gray-700 dark:text-slate-300 font-medium text-sm
                                 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors mb-5">
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Sign up with Google
              </button>

              <div className="divider mb-5">or sign up with email</div>

              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">Full Name</label>
                  <div className="relative">
                    <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
                    <input type="text" required placeholder="John Doe"
                      value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="input-field pl-10" />
                  </div>
                </div>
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
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
                    <input type={showPw ? "text" : "password"} required placeholder="Create a strong password"
                      value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                      className="input-field pl-10 pr-11" />
                    <button type="button" onClick={() => setShowPw(!showPw)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 transition-colors">
                      {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {form.password.length > 0 && (
                    <div className="mt-2">
                      <div className="flex gap-1 mb-1">
                        {strengthLevels.map((_, i) => (
                          <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i <= strength ? strengthLevels[strength].color : "bg-gray-200 dark:bg-slate-700"}`} />
                        ))}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-slate-500">
                        Strength: <span className={`font-semibold ${strength < 2 ? "text-rose-500" : strength < 3 ? "text-amber-500" : "text-emerald-500"}`}>
                          {strengthLevels[strength]?.label}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">Confirm Password</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
                    <input type={showCf ? "text" : "password"} required placeholder="Repeat your password"
                      value={form.confirm} onChange={(e) => setForm((f) => ({ ...f, confirm: e.target.value }))}
                      className={`input-field pl-10 pr-11 ${mismatch ? "border-rose-400 focus:ring-rose-400/30" : ""} ${match ? "border-emerald-400 focus:ring-emerald-400/30" : ""}`} />
                    <button type="button" onClick={() => setShowCf(!showCf)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 transition-colors">
                      {showCf ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {mismatch && <p className="text-xs text-rose-500 mt-1">Passwords do not match</p>}
                  {match && (
                    <p className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
                      <CheckCircle size={11} /> Passwords match
                    </p>
                  )}
                </div>
                <div className="flex items-start gap-2.5">
                  <input type="checkbox" id="agree" required checked={form.agree}
                    onChange={(e) => setForm((f) => ({ ...f, agree: e.target.checked }))}
                    className="w-4 h-4 mt-0.5 accent-indigo-600 rounded" />
                  <label htmlFor="agree" className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed">
                    I agree to the{" "}
                    <Link href="/terms" className="text-indigo-600 dark:text-indigo-400 hover:underline">Terms of Service</Link>
                    {" "}and{" "}
                    <Link href="/privacy" className="text-indigo-600 dark:text-indigo-400 hover:underline">Privacy Policy</Link>
                  </label>
                </div>
                <button type="submit" disabled={loading || mismatch || !form.agree}
                  className="btn-primary w-full justify-center py-2.5 text-sm disabled:opacity-50 mt-1">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="8"/>
                      </svg>
                      Creating Account...
                    </span>
                  ) : (
                    <>Create Free Account <ArrowRight size={15} /></>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-gray-100 dark:border-slate-800
                              flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-gray-400 dark:text-slate-600">
                <Link href="/privacy" className="hover:text-gray-700 dark:hover:text-slate-400 transition-colors">Privacy</Link>
                <span>·</span>
                <Link href="/terms" className="hover:text-gray-700 dark:hover:text-slate-400 transition-colors">Terms</Link>
                <span>·</span>
                <Link href="/help" className="hover:text-gray-700 dark:hover:text-slate-400 transition-colors">Help</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
