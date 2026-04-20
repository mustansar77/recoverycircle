"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Circle,
  Mail,
  Lock,
  User,
  ArrowRight,
  CheckCircle,
  Coins,
} from "lucide-react";

const passwordStrengthLevels = [
  { label: "Weak", color: "bg-rose-500", minLength: 1 },
  { label: "Fair", color: "bg-amber-500", minLength: 6 },
  { label: "Good", color: "bg-yellow-400", minLength: 8 },
  { label: "Strong", color: "bg-emerald-500", minLength: 10 },
];

function getStrength(password: string) {
  if (!password) return -1;
  if (password.length < 6) return 0;
  if (password.length < 8) return 1;
  if (password.length < 10) return 2;
  return 3;
}

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    agree: false,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const strength = getStrength(form.password);
  const passwordsMatch =
    form.confirm.length > 0 && form.password === form.confirm;
  const passwordsMismatch =
    form.confirm.length > 0 && form.password !== form.confirm;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSuccess(true);
  };

  const perks = [
    "100 free KarmaCoins on sign-up",
    "Access to 200+ weekly meetings",
    "Start your certification journey",
    "Join 50,000+ members nationwide",
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0e1528] to-[#080d1a]" />
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div
          className="blob w-[500px] h-[500px] bg-teal-600 top-[-120px] left-[-150px]"
          style={{ opacity: 0.18 }}
        />
        <div
          className="blob w-[400px] h-[400px] bg-indigo-600 bottom-[-80px] right-[-100px]"
          style={{ animationDelay: "2s", opacity: 0.18 }}
        />

        <Link href="/" className="relative flex items-center gap-2.5 z-10">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center shadow-glow">
            <Circle className="w-5 h-5 text-white fill-white/30" />
          </div>
          <span
            className="text-xl font-bold font-display"
            style={{
              background: "linear-gradient(135deg, #e0e7ff, #818cf8, #2dd4bf)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            RecoveryCircle
          </span>
        </Link>

        <div className="relative z-10 flex-1 flex flex-col justify-center py-12">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
            style={{
              background: "rgba(20,184,166,0.1)",
              border: "1px solid rgba(20,184,166,0.25)",
              color: "#2dd4bf",
              fontSize: "13px",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            <Coins size={14} />
            Join Today — It&apos;s Free
          </div>

          <h1 className="text-5xl font-black font-display leading-tight mb-5">
            Begin your{" "}
            <span className="gradient-text">recovery</span>
            <br />
            journey today
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-md">
            Create your free account and become part of America&apos;s most
            compassionate recovery community. No cost to join, no judgment.
          </p>

          {/* Perks */}
          <div className="space-y-3 mb-10">
            {perks.map((perk) => (
              <div key={perk} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center shrink-0">
                  <CheckCircle size={13} className="text-teal-400" />
                </div>
                <span className="text-sm text-slate-300">{perk}</span>
              </div>
            ))}
          </div>

          {/* Bonus callout */}
          <div className="glass rounded-2xl p-5 border border-amber-500/20 bg-amber-500/5 max-w-sm">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🎁</div>
              <div>
                <div className="text-sm font-bold text-white">
                  New Member Bonus
                </div>
                <div className="text-xs text-slate-400">
                  Get{" "}
                  <span className="text-amber-400 font-bold">
                    100 free KarmaCoins
                  </span>{" "}
                  instantly when you verify your email.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-600">
          © 2024 RecoveryCircle, Inc. · All rights reserved
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative overflow-y-auto">
        <div className="absolute inset-0 bg-[#080d1a]" />

        <div className="relative z-10 w-full max-w-md py-8">
          {/* Mobile logo */}
          <Link
            href="/"
            className="flex lg:hidden items-center gap-2.5 mb-8 justify-center"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center">
              <Circle className="w-5 h-5 text-white fill-white/30" />
            </div>
            <span
              className="text-xl font-bold font-display"
              style={{
                background: "linear-gradient(135deg, #e0e7ff, #818cf8, #2dd4bf)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              RecoveryCircle
            </span>
          </Link>

          {success ? (
            /* Success state */
            <div className="text-center">
              <div className="w-24 h-24 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={42} className="text-emerald-400" />
              </div>
              <h2 className="text-3xl font-black font-display text-white mb-3">
                Welcome to the Circle!
              </h2>
              <p className="text-slate-400 mb-6">
                Your account has been created. Check your email to verify and
                claim your{" "}
                <span className="text-amber-400 font-bold">100 KarmaCoins</span>{" "}
                welcome bonus!
              </p>
              <Link href="/login" className="btn-primary w-full justify-center py-3.5">
                <span>Sign In to Your Account</span>
                <ArrowRight size={18} className="relative z-10" />
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-3xl font-black font-display text-white mb-2">
                  Create account
                </h2>
                <p className="text-slate-400">
                  Already a member?{" "}
                  <Link
                    href="/login"
                    className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
                  >
                    Sign in
                  </Link>
                </p>
              </div>

              {/* Google SSO */}
              <button className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl glass border border-white/10 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all duration-300 font-medium text-slate-200 text-sm mb-6">
                <svg viewBox="0 0 24 24" className="w-5 h-5">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Sign up with Google
              </button>

              <div className="divider mb-6">or sign up with email</div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                    />
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      className="input-field pl-11"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                    />
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      className="input-field pl-11"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                    />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="Create a strong password"
                      value={form.password}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, password: e.target.value }))
                      }
                      className="input-field pl-11 pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>

                  {/* Password strength */}
                  {form.password.length > 0 && (
                    <div className="mt-2">
                      <div className="flex gap-1 mb-1">
                        {passwordStrengthLevels.map((_, i) => (
                          <div
                            key={i}
                            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                              i <= strength
                                ? passwordStrengthLevels[strength].color
                                : "bg-white/10"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-xs text-slate-500">
                        Password strength:{" "}
                        <span
                          className={`font-semibold ${
                            strength < 2
                              ? "text-rose-400"
                              : strength < 3
                              ? "text-amber-400"
                              : "text-emerald-400"
                          }`}
                        >
                          {passwordStrengthLevels[strength]?.label}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm password */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                    />
                    <input
                      type={showConfirm ? "text" : "password"}
                      required
                      placeholder="Repeat your password"
                      value={form.confirm}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, confirm: e.target.value }))
                      }
                      className={`input-field pl-11 pr-12 ${
                        passwordsMismatch ? "border-rose-500/50" : ""
                      } ${passwordsMatch ? "border-emerald-500/50" : ""}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {passwordsMismatch && (
                    <p className="text-xs text-rose-400 mt-1">
                      Passwords do not match
                    </p>
                  )}
                  {passwordsMatch && (
                    <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                      <CheckCircle size={11} /> Passwords match
                    </p>
                  )}
                </div>

                {/* Terms */}
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    id="agree"
                    required
                    checked={form.agree}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, agree: e.target.checked }))
                    }
                    className="w-4 h-4 mt-0.5 rounded accent-indigo-500"
                  />
                  <label htmlFor="agree" className="text-sm text-slate-400 leading-relaxed">
                    I agree to the{" "}
                    <Link href="/terms" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading || passwordsMismatch || !form.agree}
                  className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-50 mt-2"
                >
                  {loading ? (
                    <span className="relative z-10 flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="8"/>
                      </svg>
                      Creating Account...
                    </span>
                  ) : (
                    <>
                      <span>Create Free Account</span>
                      <ArrowRight size={18} className="relative z-10" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap gap-x-4 gap-y-2 justify-center text-xs text-slate-600">
                <Link href="/privacy" className="hover:text-slate-400 transition-colors">
                  Privacy Policy
                </Link>
                <span>·</span>
                <Link href="/terms" className="hover:text-slate-400 transition-colors">
                  Terms of Service
                </Link>
                <span>·</span>
                <Link href="/help" className="hover:text-slate-400 transition-colors">
                  Help Center
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
