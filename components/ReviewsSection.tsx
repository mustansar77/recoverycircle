"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Marcus Thompson",
    location: "Austin, TX",
    role: "Community Connector",
    rating: 5,
    text: "RecoveryCircle changed my life. The virtual meetings are so genuine — I've built friendships here that have lasted years. The KarmaCoins system keeps me motivated every single day.",
    initials: "MT",
    joined: "Member since 2021",
  },
  {
    name: "Sarah O'Brien",
    location: "Chicago, IL",
    role: "Hope Ambassador",
    rating: 5,
    text: "I was skeptical about online meetings at first, but the quality of support is unmatched. I've gone from attending meetings to leading them — and earned enough KarmaCoins for store items!",
    initials: "SO",
    joined: "Member since 2020",
  },
  {
    name: "David Rivera",
    location: "Miami, FL",
    role: "Pathway Pioneer",
    rating: 5,
    text: "The certification program is incredibly well-designed. I completed Level 2 and my meeting attendance grew immediately. The Zoom integration works perfectly.",
    initials: "DR",
    joined: "Member since 2022",
  },
  {
    name: "Jennifer Walsh",
    location: "Portland, OR",
    role: "Fresh Start Guide",
    rating: 5,
    text: "I started three months ago and already feel like part of a real family. The Fresh Start certification helped me understand how to truly support others.",
    initials: "JW",
    joined: "Member since 2024",
  },
  {
    name: "Robert Chen",
    location: "Seattle, WA",
    role: "Recovery Visionary",
    rating: 5,
    text: "Reaching the highest certification level has been the most rewarding journey. Mentoring others and watching them grow — RecoveryCircle gave my recovery purpose.",
    initials: "RC",
    joined: "Member since 2019",
  },
  {
    name: "Lisa Monroe",
    location: "Nashville, TN",
    role: "Community Connector",
    rating: 5,
    text: "The KarmaCoins I earned paid for amazing merch AND I got to gift coins to a friend in need. The generosity this platform fosters is unlike anything else.",
    initials: "LM",
    joined: "Member since 2022",
  },
];

const avatarColors = [
  "bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300",
  "bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300",
  "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300",
  "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300",
  "bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300",
  "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300",
];

export default function ReviewsSection() {
  const [page, setPage] = useState(0);
  const [fading, setFading] = useState(false);
  const perPage = 3;
  const total = Math.ceil(reviews.length / perPage);
  const visible = reviews.slice(page * perPage, page * perPage + perPage);

  const changePage = (next: number) => {
    if (fading || next === page) return;
    setFading(true);
    setTimeout(() => {
      setPage(next);
      setFading(false);
    }, 220);
  };

  return (
    <section id="reviews" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <span className="section-label">Member Stories</span>
            <h2 className="section-heading">Real people, real recovery</h2>
          </div>
          {/* Overall rating */}
          <div className="card rounded-xl px-5 py-4 flex items-center gap-4 shrink-0">
            <div className="text-center">
              <div className="text-3xl font-black font-display text-amber-500">4.9</div>
              <div className="flex gap-0.5 justify-center mt-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={11} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
            </div>
            <div className="w-px h-10 bg-gray-100 dark:bg-slate-700" />
            <div>
              <div className="text-sm font-bold text-gray-900 dark:text-white">12,400+</div>
              <div className="text-xs text-gray-400 dark:text-slate-500">Verified Reviews</div>
            </div>
          </div>
        </div>

        {/* Reviews grid */}
        <div
          className="grid md:grid-cols-3 gap-5 mb-8 transition-all duration-220"
          style={{
            opacity: fading ? 0 : 1,
            transform: fading ? "translateY(8px)" : "translateY(0)",
            transition: "opacity 220ms ease, transform 220ms ease",
          }}
        >
          {visible.map((r, i) => (
            <div key={r.name} className="card card-hover rounded-xl p-5 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${avatarColors[page * perPage + i] ?? avatarColors[0]}`}>
                  {r.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">{r.name}</div>
                  <div className="text-xs text-gray-400 dark:text-slate-500">{r.location} · {r.role}</div>
                </div>
              </div>

              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={12} className="text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed flex-1">
                &quot;{r.text}&quot;
              </p>

              <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800
                              text-xs text-gray-400 dark:text-slate-600">
                {r.joined}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-3">
          <button onClick={() => changePage(Math.max(0, page - 1))} disabled={page === 0}
            className="w-8 h-8 rounded-full border border-gray-200 dark:border-slate-700
                       bg-white dark:bg-slate-900 text-gray-500 dark:text-slate-400
                       flex items-center justify-center hover:border-indigo-300 dark:hover:border-indigo-700
                       disabled:opacity-30 transition-colors">
            <ChevronLeft size={14} />
          </button>
          <div className="flex gap-1.5">
            {Array.from({ length: total }).map((_, i) => (
              <button key={i} onClick={() => changePage(i)}
                className={`transition-all duration-200 rounded-full ${i === page ? "w-5 h-1.5 bg-indigo-600" : "w-1.5 h-1.5 bg-gray-300 dark:bg-slate-600"}`} />
            ))}
          </div>
          <button onClick={() => changePage(Math.min(total - 1, page + 1))} disabled={page === total - 1}
            className="w-8 h-8 rounded-full border border-gray-200 dark:border-slate-700
                       bg-white dark:bg-slate-900 text-gray-500 dark:text-slate-400
                       flex items-center justify-center hover:border-indigo-300 dark:hover:border-indigo-700
                       disabled:opacity-30 transition-colors">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
