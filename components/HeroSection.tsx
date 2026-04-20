"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, Play, Users, Star, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    tag: "Welcome to RecoveryCircle",
    headline: "Heal Together,",
    headlineAccent: "Grow Together",
    sub: "America's most supportive virtual recovery community. Connect with peers, attend live meetings, and rebuild your life — one step at a time.",
    cta: "Start Your Journey",
    ctaSecondary: "Watch Demo",
    accent: "from-indigo-500 to-purple-500",
  },
  {
    tag: "Virtual Support Meetings",
    headline: "Real Connections,",
    headlineAccent: "Real Healing",
    sub: "Join secure, stigma-free virtual meetings led by certified facilitators. Available 24/7, from anywhere in the United States.",
    cta: "Browse Meetings",
    ctaSecondary: "Learn More",
    accent: "from-teal-500 to-cyan-500",
  },
  {
    tag: "KarmaCoins Rewards",
    headline: "Every Step",
    headlineAccent: "Rewarded",
    sub: "Earn KarmaCoins for attending meetings, referring friends, and completing recovery milestones. Redeem them in our wellness store.",
    cta: "Explore Rewards",
    ctaSecondary: "See Store",
    accent: "from-amber-500 to-orange-500",
  },
  {
    tag: "Professional Certifications",
    headline: "Become a",
    headlineAccent: "Certified Leader",
    sub: "Level up from Fresh Start Guide to Recovery Visionary. Earn credentials, lead meetings, and inspire others on their recovery journey.",
    cta: "View Certifications",
    ctaSecondary: "Start Now",
    accent: "from-purple-500 to-pink-500",
  },
];

const stats = [
  { icon: Users, value: "50,000+", label: "Members" },
  { icon: Star, value: "4.9/5", label: "Avg. Rating" },
  { icon: TrendingUp, value: "200K+", label: "Meetings Hosted" },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const go = useCallback(
    (dir: number) => {
      if (animating) return;
      setAnimating(true);
      setTimeout(() => {
        setCurrent((p) => (p + dir + slides.length) % slides.length);
        setAnimating(false);
      }, 400);
    },
    [animating]
  );

  useEffect(() => {
    const t = setInterval(() => go(1), 5000);
    return () => clearInterval(t);
  }, [go]);

  const slide = slides[current];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 dot-pattern opacity-50" />

      {/* Blobs */}
      <div
        className="blob w-[600px] h-[600px] bg-indigo-600 top-[-100px] left-[-200px]"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="blob w-[500px] h-[500px] bg-teal-500 bottom-[-100px] right-[-150px]"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="blob w-[300px] h-[300px] bg-purple-600 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div>
          <div
            key={current + "tag"}
            className={`transition-all duration-400 ${
              animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
            }`}
          >
            <div className="section-tag mb-6">
              <span
                className={`w-2 h-2 rounded-full bg-gradient-to-r ${slide.accent} animate-pulse`}
              />
              {slide.tag}
            </div>

            <h1 className="text-5xl xl:text-7xl font-black font-display leading-[1.05] tracking-tight mb-6">
              <span className="text-white">{slide.headline}</span>
              <br />
              <span className="gradient-text">{slide.headlineAccent}</span>
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed max-w-lg mb-8">
              {slide.sub}
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/signup" className="btn-primary text-base px-7 py-3.5">
                <span>{slide.cta}</span>
                <ArrowRight size={18} className="relative z-10" />
              </Link>
              <button className="btn-outline text-base px-7 py-3.5 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <Play size={14} className="ml-0.5" />
                </div>
                {slide.ctaSecondary}
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <Icon size={18} className="text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white font-display">
                      {value}
                    </div>
                    <div className="text-xs text-slate-500">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Visual card */}
        <div className="relative">
          {/* Main card */}
          <div
            key={current + "card"}
            className={`relative rounded-3xl overflow-hidden transition-all duration-500 ${
              animating
                ? "opacity-0 scale-95 translate-x-8"
                : "opacity-100 scale-100 translate-x-0"
            }`}
          >
            <div className="glass gradient-border p-8 rounded-3xl">
              {/* Decorative gradient top */}
              <div
                className={`h-48 rounded-2xl bg-gradient-to-br ${slide.accent} opacity-80 mb-6 flex items-center justify-center relative overflow-hidden`}
              >
                <div className="absolute inset-0 opacity-20">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute rounded-full border border-white/30"
                      style={{
                        width: `${(i + 1) * 80}px`,
                        height: `${(i + 1) * 80}px`,
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                      }}
                    />
                  ))}
                </div>
                <div className="relative text-center">
                  <div className="text-6xl font-black text-white font-display leading-none">
                    RC
                  </div>
                  <div className="text-sm text-white/80 mt-1 font-medium">
                    RecoveryCircle
                  </div>
                </div>
              </div>

              {/* Live meeting card */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                    Live Now
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    47 attending
                  </span>
                </div>

                {[
                  {
                    title: "Morning Gratitude Circle",
                    host: "Sarah M.",
                    time: "9:00 AM ET",
                    coins: "+15 KC",
                  },
                  {
                    title: "Evening Reflection",
                    host: "James R.",
                    time: "7:00 PM ET",
                    coins: "+20 KC",
                  },
                  {
                    title: "Weekend Warriors",
                    host: "Lisa K.",
                    time: "Sat 10 AM",
                    coins: "+25 KC",
                  },
                ].map((meeting) => (
                  <div
                    key={meeting.title}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5 hover:border-indigo-500/30 transition-all cursor-pointer group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-indigo-500/20 flex items-center justify-center shrink-0">
                      <Users size={15} className="text-indigo-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-white truncate">
                        {meeting.title}
                      </div>
                      <div className="text-xs text-slate-500">
                        {meeting.host} · {meeting.time}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-1 rounded-lg">
                      {meeting.coins}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 glass rounded-2xl p-4 flex items-center gap-3 border border-white/8 animate-float">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-lg font-bold text-white">
              K
            </div>
            <div>
              <div className="text-sm font-bold text-white">+250 KarmaCoins</div>
              <div className="text-xs text-slate-500">Earned this week</div>
            </div>
          </div>

          {/* Floating badge 2 */}
          <div
            className="absolute -top-4 -right-4 glass rounded-2xl p-3 flex items-center gap-2 border border-white/8 animate-float"
            style={{ animationDelay: "2s" }}
          >
            <Star size={16} className="text-amber-400 fill-amber-400" />
            <span className="text-sm font-bold text-white">4.9 Rating</span>
          </div>
        </div>
      </div>

      {/* Carousel controls */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
        <button
          onClick={() => go(-1)}
          className="w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all"
        >
          <ChevronLeft size={16} className="text-slate-400" />
        </button>

        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (!animating) {
                  setAnimating(true);
                  setTimeout(() => {
                    setCurrent(i);
                    setAnimating(false);
                  }, 300);
                }
              }}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-6 h-2 bg-indigo-500"
                  : "w-2 h-2 bg-slate-600 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => go(1)}
          className="w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all"
        >
          <ChevronRight size={16} className="text-slate-400" />
        </button>
      </div>
    </section>
  );
}
