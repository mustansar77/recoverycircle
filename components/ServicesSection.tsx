import Link from "next/link";
import { Video, Award, Coins, ShoppingBag, ArrowRight, Check } from "lucide-react";

const services = [
  {
    icon: Video,
    title: "Virtual Meetings",
    tagline: "Connect Anytime, Anywhere",
    desc: "Join secure, HIPAA-conscious video meetings led by certified facilitators. Daily circles, themed sessions, and one-on-one peer support.",
    features: [
      "HD video up to 100 participants",
      "Breakout rooms for small groups",
      "Anonymous attendance option",
      "24/7 on-demand session library",
      "Zoom-powered infrastructure",
    ],
    iconBg: "bg-indigo-50 dark:bg-indigo-950/50 border-indigo-100 dark:border-indigo-900",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    badge: "Most Popular",
    href: "#meetings",
  },
  {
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
    iconBg: "bg-teal-50 dark:bg-teal-950/50 border-teal-100 dark:border-teal-900",
    iconColor: "text-teal-600 dark:text-teal-400",
    badge: "Career-Boosting",
    href: "#certifications",
  },
  {
    icon: Coins,
    title: "KarmaCoins",
    tagline: "Every Action Has a Reward",
    desc: "Virtual currency that rewards participation and leadership. Earn for hosting meetings, referring users, and completing recovery challenges.",
    features: [
      "Earn for every 10 paid attendees",
      "Bonus coins for referrals",
      "Challenge completions",
      "Redeem in the store",
      "Gift coins to others",
    ],
    iconBg: "bg-amber-50 dark:bg-amber-950/50 border-amber-100 dark:border-amber-900",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "Unique Rewards",
    href: "#karmacoins",
  },
  {
    icon: ShoppingBag,
    title: "Recovery Store",
    tagline: "Wear Your Journey",
    desc: "Shop curated wellness merchandise — motivational mugs to recovery apparel. Pay with KarmaCoins or directly. Every purchase supports the community.",
    features: [
      "Premium quality merchandise",
      "Recovery-themed apparel",
      "Drinkware & accessories",
      "Pay with KarmaCoins",
      "Free shipping on $50+",
    ],
    iconBg: "bg-rose-50 dark:bg-rose-950/50 border-rose-100 dark:border-rose-900",
    iconColor: "text-rose-600 dark:text-rose-400",
    badge: "New Items Weekly",
    href: "#store",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label">Our Services</span>
          <h2 className="section-heading mb-4">
            Everything you need for your recovery journey
          </h2>
          <p className="section-sub">
            Four powerful pillars designed to support, reward, and empower every step of your path to wellness.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div key={s.title} className="card card-hover rounded-2xl p-7 flex flex-col">
              <div className="flex items-start justify-between mb-5">
                <div className={`w-12 h-12 rounded-xl ${s.iconBg} border flex items-center justify-center`}>
                  <s.icon size={22} className={s.iconColor} />
                </div>
                <span className="text-xs font-semibold text-gray-500 dark:text-slate-500
                                 bg-gray-50 dark:bg-slate-800
                                 border border-gray-100 dark:border-slate-700
                                 px-2.5 py-1 rounded-full">
                  {s.badge}
                </span>
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
                {s.tagline}
              </p>
              <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed mb-5">{s.desc}</p>

              <ul className="space-y-2 mb-6 flex-1">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm">
                    <Check size={14} className="text-indigo-500 shrink-0" />
                    <span className="text-gray-600 dark:text-slate-300">{f}</span>
                  </li>
                ))}
              </ul>

              <a href={s.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold
                           text-indigo-600 dark:text-indigo-400
                           hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
                Explore {s.title} <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="https://recoverycircleapp.vercel.app/login" className="btn-primary px-8 py-3 text-base gap-2">
            Start Free Today <ArrowRight size={16} />
          </a>
          <p className="mt-3 text-sm text-gray-400 dark:text-slate-500">No credit card required · Cancel anytime</p>
        </div>
      </div>
    </section>
  );
}
