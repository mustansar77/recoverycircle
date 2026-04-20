"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Circle,
  Mail,
  Lock,
  ArrowRight,
  Shield,
  Users,
  Star,
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0e1528] to-[#080d1a]" />
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="blob w-[500px] h-[500px] bg-indigo-700 top-[-100px] left-[-150px]" />
        <div
          className="blob w-[400px] h-[400px] bg-teal-600 bottom-[-80px] right-[-100px]"
          style={{ animationDelay: "3s" }}
        />

        {/* Logo */}
        <Link href="/" className="relative flex items-center gap-2.5 z-10">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center shadow-glow">
            <Circle className="w-5 h-5 text-white fill-white/30" />
          </div>
          <span
            className="text-xl font-bold font-display"
            style={{
              background:
                "linear-gradient(135deg, #e0e7ff 0%, #818cf8 50%, #2dd4bf 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            RecoveryCircle
          </span>
        </Link>

        {/* Center content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-12">
          <div className="section-tag mb-6">Welcome Back</div>
          <h1 className="text-5xl font-black font-display leading-tight mb-5">
            Your journey{" "}
            <span className="gradient-text">continues</span>
            <br />
            here
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-md">
            Sign back into your RecoveryCircle account to access your meetings,
            check your KarmaCoins, and continue your certified recovery path.
          </p>

          {/* Stats */}
          <div className="space-y-4">
            {[
              {
                icon: Users,
                label: "50,000+ members supporting each other daily",
                color: "text-indigo-400",
                bg: "bg-indigo-500/10",
              },
              {
                icon: Shield,
                label: "HIPAA-conscious, end-to-end encrypted sessions",
                color: "text-teal-400",
                bg: "bg-teal-500/10",
              },
              {
                icon: Star,
                label: "4.9/5 average member satisfaction rating",
                color: "text-amber-400",
                bg: "bg-amber-500/10",
              },
            ].map(({ icon: Icon, label, color, bg }) => (
              <div key={label} className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center shrink-0`}
                >
                  <Icon size={17} className={color} />
                </div>
                <span className="text-sm text-slate-300">{label}</span>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="mt-10 glass rounded-2xl p-5 border border-white/8 max-w-md">
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={13}
                  className="text-amber-400 fill-amber-400"
                />
              ))}
            </div>
            <p className="text-sm text-slate-300 italic leading-relaxed mb-3">
              &quot;I log in every morning before my day starts. RecoveryCircle
              has become my anchor.&quot;
            </p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-teal-500" />
              <span className="text-xs text-slate-500">
                — Alex M., Recovery Visionary
              </span>
            </div>
          </div>
        </div>

        {/* Footer text */}
        <div className="relative z-10 text-xs text-slate-600">
          © 2024 RecoveryCircle, Inc. · All rights reserved
        </div>
      </div>

      {/* Right panel: Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
        <div className="absolute inset-0 bg-[#080d1a]" />
        <div
          className="blob w-64 h-64 bg-purple-700 top-0 right-0 lg:hidden"
          style={{ opacity: 0.08 }}
        />

        <div className="relative z-10 w-full max-w-md">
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

          <div className="mb-8">
            <h2 className="text-3xl font-black font-display text-white mb-2">
              Sign in
            </h2>
            <p className="text-slate-400">
              New to RecoveryCircle?{" "}
              <Link
                href="/signup"
                className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
              >
                Create an account
              </Link>
            </p>
          </div>

          {/* Google SSO */}
          <button className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl glass border border-white/10 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all duration-300 font-medium text-slate-200 text-sm mb-6">
            <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="divider mb-6">or continue with email</div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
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

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-300">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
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
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 rounded accent-indigo-500"
              />
              <label htmlFor="remember" className="text-sm text-slate-400">
                Remember me for 30 days
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-60"
            >
              {loading ? (
                <span className="relative z-10 flex items-center gap-2">
                  <svg
                    className="animate-spin w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeDasharray="32"
                      strokeDashoffset="8"
                    />
                  </svg>
                  Signing in...
                </span>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={18} className="relative z-10" />
                </>
              )}
            </button>
          </form>

          {/* Bottom links */}
          <div className="mt-8 pt-6 border-t border-white/5">
            <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center text-xs text-slate-600">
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
          </div>
        </div>
      </div>
    </div>
  );
}
