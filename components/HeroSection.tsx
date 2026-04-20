"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, Users, Star, TrendingUp, Play, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    tag: "Welcome to RecoveryCircle",
    headline: "Heal Together,",
    accent: "Grow Together",
    body: "America's most supportive virtual recovery community. Connect with peers, attend live meetings, and rebuild your life — one step at a time.",
  },
  {
    tag: "Virtual Support Meetings",
    headline: "Real Connections,",
    accent: "Real Healing",
    body: "Join secure, stigma-free video meetings led by certified facilitators. Available 24/7 from anywhere in the United States.",
  },
  {
    tag: "KarmaCoins Rewards",
    headline: "Every Step",
    accent: "Gets Rewarded",
    body: "Earn KarmaCoins for attending meetings, referring friends, and completing milestones. Redeem them in our wellness store.",
  },
  {
    tag: "Professional Certifications",
    headline: "Become a",
    accent: "Certified Leader",
    body: "Earn credentials, lead meetings, and inspire others — progress from Fresh Start Guide all the way to Recovery Visionary.",
  },
];

const stats = [
  { icon: Users, value: "50,000+", label: "Members" },
  { icon: Star, value: "4.9/5", label: "Avg. Rating" },
  { icon: TrendingUp, value: "200K+", label: "Meetings Hosted" },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);

  const go = useCallback((dir: number) => {
    if (fading) return;
    setFading(true);
    setTimeout(() => {
      setCurrent((p) => (p + dir + slides.length) % slides.length);
      setFading(false);
    }, 250);
  }, [fading]);

  useEffect(() => {
    const t = setInterval(() => go(1), 5500);
    return () => clearInterval(t);
  }, [go]);

  const slide = slides[current];

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden
                        bg-white dark:bg-slate-950">
      {/* Subtle dot background */}
      <div className="absolute inset-0 dot-bg opacity-60 dark:opacity-100" />

      {/* Soft accent blob — only one, very subtle */}
      <div className="absolute top-[-120px] right-[-120px] w-[480px] h-[480px] rounded-full
                      bg-indigo-100 dark:bg-indigo-950/60 blur-3xl opacity-60 dark:opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left — text */}
        <div
          className={`transition-all duration-250 ${fading ? "opacity-0 translate-y-3" : "opacity-100 translate-y-0"}`}
        >
          <span className="inline-block text-indigo-600 dark:text-indigo-400 font-semibold text-sm
                           uppercase tracking-wider mb-4 bg-indigo-50 dark:bg-indigo-950/60
                           px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-900">
            {slide.tag}
          </span>

          <h1 className="text-5xl xl:text-6xl font-black font-display leading-[1.08] tracking-tight mb-5">
            <span className="text-gray-900 dark:text-white">{slide.headline}</span>
            <br />
            <span className="gradient-text">{slide.accent}</span>
          </h1>

          <p className="text-lg text-gray-500 dark:text-slate-400 leading-relaxed max-w-lg mb-8">
            {slide.body}
          </p>

          <div className="flex flex-wrap gap-3 mb-12">
            <Link href="/signup" className="btn-primary px-6 py-3 text-base gap-2">
              Start Your Journey <ArrowRight size={16} />
            </Link>
            <button className="btn-outline px-6 py-3 text-base gap-2">
              <span className="w-7 h-7 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center">
                <Play size={12} className="ml-0.5" />
              </span>
              Watch Demo
            </button>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60
                                border border-indigo-100 dark:border-indigo-900
                                flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white leading-none">{value}</div>
                  <div className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — meeting preview card */}
        <div
          className={`relative transition-all duration-250 ${fading ? "opacity-0 translate-x-3" : "opacity-100 translate-x-0"}`}
        >
          <div className="card rounded-2xl p-6 shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
                  Live Meetings
                </div>
                <div className="text-base font-bold text-gray-900 dark:text-white">Today&apos;s Schedule</div>
              </div>
              <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400
                               bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-100 dark:border-emerald-900
                               px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                3 Live Now
              </span>
            </div>

            {/* Meeting list */}
            <div className="space-y-2.5 mb-5">
              {[
                { title: "Morning Gratitude Circle", host: "Sarah M.", time: "9:00 AM ET", coins: "+15 KC", live: true },
                { title: "Evening Reflection", host: "James R.", time: "7:00 PM ET", coins: "+20 KC", live: false },
                { title: "Weekend Warriors", host: "Lisa K.", time: "Sat 10 AM", coins: "+25 KC", live: false },
              ].map((m) => (
                <div key={m.title}
                  className="flex items-center gap-3 p-3 rounded-lg
                             bg-gray-50 dark:bg-slate-800/60
                             border border-gray-100 dark:border-slate-700/60
                             hover:border-indigo-200 dark:hover:border-indigo-800
                             transition-colors duration-150 cursor-pointer group">
                  <div className={`w-2 h-2 rounded-full shrink-0 ${m.live ? "bg-emerald-500" : "bg-gray-300 dark:bg-slate-600"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-900 dark:text-white truncate">{m.title}</div>
                    <div className="text-xs text-gray-400 dark:text-slate-500">{m.host} · {m.time}</div>
                  </div>
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400 shrink-0">{m.coins}</span>
                </div>
              ))}
            </div>

            {/* Footer stat */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-slate-800">
              <div className="text-xs text-gray-400 dark:text-slate-500">47 people attending now</div>
              <Link href="/signup"
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400
                           hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
                Join a meeting →
              </Link>
            </div>
          </div>

          {/* Small floating badge */}
          <div className="absolute -bottom-4 -left-4 card rounded-xl px-4 py-3 shadow-lg
                          flex items-center gap-2.5 animate-float">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/60
                            border border-amber-200 dark:border-amber-900
                            flex items-center justify-center text-base">🪙</div>
            <div>
              <div className="text-xs font-bold text-gray-900 dark:text-white">+250 KarmaCoins</div>
              <div className="text-xs text-gray-400 dark:text-slate-500">Earned this week</div>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        <button onClick={() => go(-1)}
          className="w-8 h-8 rounded-full border border-gray-200 dark:border-slate-700
                     bg-white dark:bg-slate-900 text-gray-500 dark:text-slate-400
                     hover:border-indigo-300 dark:hover:border-indigo-700
                     flex items-center justify-center transition-colors">
          <ChevronLeft size={14} />
        </button>
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button key={i} onClick={() => { if (!fading) { setFading(true); setTimeout(() => { setCurrent(i); setFading(false); }, 200); } }}
              className={`transition-all duration-300 rounded-full ${i === current ? "w-5 h-1.5 bg-indigo-600" : "w-1.5 h-1.5 bg-gray-300 dark:bg-slate-600"}`}
            />
          ))}
        </div>
        <button onClick={() => go(1)}
          className="w-8 h-8 rounded-full border border-gray-200 dark:border-slate-700
                     bg-white dark:bg-slate-900 text-gray-500 dark:text-slate-400
                     hover:border-indigo-300 dark:hover:border-indigo-700
                     flex items-center justify-center transition-colors">
          <ChevronRight size={14} />
        </button>
      </div>
    </section>
  );
}
