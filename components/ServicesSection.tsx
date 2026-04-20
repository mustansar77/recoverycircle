"use client";

import Link from "next/link";
import {
  Video,
  Award,
  Coins,
  ShoppingBag,
  ArrowRight,
  Check,
} from "lucide-react";

const services = [
  {
    id: "meetings",
    icon: Video,
    title: "Virtual Meetings",
    tagline: "Connect Anytime, Anywhere",
    desc: "Join secure, HIPAA-conscious video meetings led by certified facilitators. Choose from daily circles, themed sessions, and one-on-one peer support.",
    features: [
      "HD video with up to 100 participants",
      "Breakout rooms for small groups",
      "Anonymous attendance option",
      "24/7 on-demand session library",
      "Zoom-powered infrastructure",
    ],
    gradient: "from-indigo-600 to-purple-600",
    glow: "rgba(99,102,241,0.3)",
    badge: "Most Popular",
    href: "#meetings",
  },
  {
    id: "certifications",
    icon: Award,
    title: "Certifications",
    tagline: "Become a Certified Leader",
    desc: "Earn professional credentials as a recovery facilitator. Progress through 5 levels — from Fresh Start Guide to Recovery Visionary.",
    features: [
      "5 progressive certification levels",
      "Self-paced online curriculum",
      "Live practicum sessions",
      "Digital badges & certificates",
      "Mentor program access",
    ],
    gradient: "from-teal-600 to-cyan-600",
    glow: "rgba(20,184,166,0.3)",
    badge: "Career-Boosting",
    href: "#certifications",
  },
  {
    id: "karmacoins",
    icon: Coins,
    title: "KarmaCoins",
    tagline: "Every Action Has a Reward",
    desc: "Our virtual currency rewards participation and leadership. Earn KarmaCoins for hosting meetings, referring users, and completing recovery challenges.",
    features: [
      "Earn for every 10 paid attendees",
      "Bonus coins for referrals",
      "Challenge completions",
      "Redeem in the store",
      "Gift coins to others",
    ],
    gradient: "from-amber-500 to-orange-500",
    glow: "rgba(245,158,11,0.3)",
    badge: "Unique Rewards",
    href: "#karmacoins",
  },
  {
    id: "store",
    icon: ShoppingBag,
    title: "Recovery Store",
    tagline: "Wear Your Journey",
    desc: "Shop our curated wellness merchandise — from motivational mugs to recovery apparel. Use KarmaCoins or pay directly. Every purchase supports the community.",
    features: [
      "Premium quality merchandise",
      "Recovery-themed apparel",
      "Drinkware & accessories",
      "Pay with KarmaCoins",
      "Free shipping on $50+",
    ],
    gradient: "from-rose-600 to-pink-600",
    glow: "rgba(244,63,94,0.3)",
    badge: "New Items Weekly",
    href: "#store",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0f1e]/60 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-tag justify-center mx-auto">
            Our Services
          </div>
          <h2 className="text-4xl xl:text-5xl font-black font-display leading-tight mb-5">
            Everything you need for{" "}
            <span className="gradient-text">your recovery journey</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Four powerful pillars designed to support, reward, and empower
            every step of your path to wellness.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <div
              key={s.id}
              className="glass glass-hover rounded-3xl p-8 border border-white/5 relative overflow-hidden group"
            >
              {/* Background glow */}
              <div
                className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: s.glow }}
              />

              {/* Top row */}
              <div className="flex items-start justify-between mb-6 relative">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center shadow-lg`}
                >
                  <s.icon size={26} className="text-white" />
                </div>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full glass border border-white/10 text-slate-300">
                  {s.badge}
                </span>
              </div>

              {/* Content */}
              <div className="relative">
                <div className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-1">
                  {s.tagline}
                </div>
                <h3 className="text-2xl font-bold font-display text-white mb-3">
                  {s.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {s.desc}
                </p>

                {/* Features list */}
                <ul className="space-y-2 mb-8">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <div
                        className={`w-5 h-5 rounded-full bg-gradient-to-br ${s.gradient} flex items-center justify-center shrink-0`}
                      >
                        <Check size={11} className="text-white" />
                      </div>
                      <span className="text-slate-300">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={s.href}
                  className={`inline-flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${s.gradient} bg-clip-text text-transparent hover:opacity-80 transition-opacity group/link`}
                >
                  Explore {s.title}
                  <ArrowRight
                    size={15}
                    className={`text-indigo-400 group-hover/link:translate-x-1 transition-transform`}
                  />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <Link href="/signup" className="btn-primary px-8 py-3.5">
              <span>Start Free Today</span>
              <ArrowRight size={18} className="relative z-10" />
            </Link>
            <span className="text-slate-500 text-sm">
              No credit card required · Cancel anytime
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
