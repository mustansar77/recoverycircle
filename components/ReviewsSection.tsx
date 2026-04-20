"use client";

import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Marcus Thompson",
    location: "Austin, TX",
    role: "Community Connector",
    rating: 5,
    text: "RecoveryCircle changed my life. The virtual meetings are so genuine — I've built friendships here that have lasted years. The KarmaCoins system keeps me motivated to keep showing up every single day.",
    initials: "MT",
    gradient: "from-indigo-500 to-purple-500",
    joined: "Member since 2021",
  },
  {
    name: "Sarah O'Brien",
    location: "Chicago, IL",
    role: "Hope Ambassador",
    rating: 5,
    text: "I was skeptical about online meetings at first, but the quality of support here is unmatched. I've gone from attending meetings to leading them — and I've earned enough KarmaCoins to furnish my recovery space with store items!",
    initials: "SO",
    gradient: "from-teal-500 to-cyan-500",
    joined: "Member since 2020",
  },
  {
    name: "David Rivera",
    location: "Miami, FL",
    role: "Pathway Pioneer",
    rating: 5,
    text: "The certification program is incredibly well-designed. I completed Level 2 and immediately saw my meeting attendance grow. The platform is smooth, the Zoom integration works perfectly, and the community is incredibly welcoming.",
    initials: "DR",
    gradient: "from-amber-500 to-orange-500",
    joined: "Member since 2022",
  },
  {
    name: "Jennifer Walsh",
    location: "Portland, OR",
    role: "Fresh Start Guide",
    rating: 5,
    text: "I just started three months ago and already feel like part of a real family. The Fresh Start certification helped me understand how to truly support others. I can't imagine my recovery without this community.",
    initials: "JW",
    gradient: "from-rose-500 to-pink-500",
    joined: "Member since 2024",
  },
  {
    name: "Robert Chen",
    location: "Seattle, WA",
    role: "Recovery Visionary",
    rating: 5,
    text: "I've reached the highest certification level and it's been the most rewarding journey. Mentoring others, earning lifetime certification, and watching my mentees grow — RecoveryCircle has given my recovery purpose and direction.",
    initials: "RC",
    gradient: "from-purple-500 to-indigo-500",
    joined: "Member since 2019",
  },
  {
    name: "Lisa Monroe",
    location: "Nashville, TN",
    role: "Community Connector",
    rating: 5,
    text: "The KarmaCoins I've earned paid for amazing merch AND I got to gift coins to a friend going through a tough time. The generosity this platform fosters is unlike anything I've experienced in recovery support.",
    initials: "LM",
    gradient: "from-emerald-500 to-teal-500",
    joined: "Member since 2022",
  },
];

export default function ReviewsSection() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(reviews.length / perPage);
  const visible = reviews.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="reviews" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-tag justify-center mx-auto">
            <Star size={14} className="fill-amber-400 text-amber-400" /> Member Stories
          </div>
          <h2 className="text-4xl xl:text-5xl font-black font-display leading-tight mb-5">
            Real people,{" "}
            <span className="gradient-text">real recovery</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Hear from members whose lives have been transformed by the
            RecoveryCircle community.
          </p>
        </div>

        {/* Overall rating banner */}
        <div className="glass rounded-2xl p-6 border border-white/5 mb-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-5xl font-black font-display gradient-text-gold">
                4.9
              </div>
              <div className="flex gap-0.5 justify-center mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <div className="text-xs text-slate-500 mt-1">Average Rating</div>
            </div>
            <div className="w-px h-16 bg-white/10" />
            <div className="grid grid-cols-2 gap-x-8 gap-y-2">
              {[
                { stars: 5, pct: 91 },
                { stars: 4, pct: 7 },
                { stars: 3, pct: 1 },
                { stars: 2, pct: 1 },
              ].map(({ stars, pct }) => (
                <div key={stars} className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 w-6">{stars}★</span>
                  <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">{pct}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center sm:text-right">
            <div className="text-2xl font-bold text-white">12,400+</div>
            <div className="text-sm text-slate-400">Verified Reviews</div>
            <div className="mt-2 text-xs text-emerald-400">
              ✓ All reviews from verified members
            </div>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {visible.map((r) => (
            <div
              key={r.name}
              className="glass glass-hover rounded-3xl p-6 border border-white/5 flex flex-col relative overflow-hidden"
            >
              <Quote
                size={40}
                className="absolute top-4 right-4 text-white/4 rotate-180"
              />
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${r.gradient} flex items-center justify-center font-bold text-white text-sm shrink-0`}
                >
                  {r.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{r.name}</div>
                  <div className="text-xs text-slate-500">
                    {r.location} · {r.role}
                  </div>
                </div>
              </div>

              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className="text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              <p className="text-sm text-slate-300 leading-relaxed flex-1 relative">
                &quot;{r.text}&quot;
              </p>

              <div className="mt-4 pt-4 border-t border-white/5 text-xs text-slate-600">
                {r.joined}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:border-indigo-500/40 disabled:opacity-30 transition-all"
          >
            <ChevronLeft size={16} className="text-slate-400" />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === page
                    ? "w-6 h-2 bg-indigo-500"
                    : "w-2 h-2 bg-slate-600 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:border-indigo-500/40 disabled:opacity-30 transition-all"
          >
            <ChevronRight size={16} className="text-slate-400" />
          </button>
        </div>
      </div>
    </section>
  );
}
