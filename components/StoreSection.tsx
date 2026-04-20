"use client";

import { useState } from "react";
import { ShoppingCart, Star, Coins } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Recovery Journey Mug",
    category: "Drinkware",
    desc: "Premium ceramic mug with an inspiring recovery message. Start your morning with intention.",
    price: 24.99,
    karmaPrice: 250,
    rating: 4.9,
    reviews: 128,
    emoji: "☕",
    badge: "Best Seller",
    badgeColor: "text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-900",
  },
  {
    id: 2,
    name: "Hope Horizon Tee",
    category: "Apparel",
    desc: "Soft, breathable unisex T-shirt with our 'One Day at a Time' design. All sizes available.",
    price: 34.99,
    karmaPrice: 350,
    rating: 4.8,
    reviews: 94,
    emoji: "👕",
    badge: "New",
    badgeColor: "text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-900",
  },
  {
    id: 3,
    name: "Recovery Pen Set",
    category: "Accessories",
    desc: "Elegant pen set with affirmations engraved. Perfect for journaling your recovery journey.",
    price: 19.99,
    karmaPrice: 200,
    rating: 4.7,
    reviews: 62,
    emoji: "✒️",
    badge: "Popular",
    badgeColor: "text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50 border-teal-200 dark:border-teal-900",
  },
  {
    id: 4,
    name: "Clarity Water Bottle",
    category: "Drinkware",
    desc: "32oz insulated stainless steel bottle with daily affirmations. Stay hydrated and inspired.",
    price: 42.99,
    karmaPrice: 430,
    rating: 4.9,
    reviews: 176,
    emoji: "🫙",
    badge: "Top Rated",
    badgeColor: "text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-900",
  },
  {
    id: 5,
    name: "Strength Hoodie",
    category: "Apparel",
    desc: "Premium heavyweight hoodie with the RecoveryCircle emblem. Cozy and meaningful.",
    price: 59.99,
    karmaPrice: 600,
    rating: 4.8,
    reviews: 83,
    emoji: "🧥",
    badge: "Fan Fave",
    badgeColor: "text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50 border-purple-200 dark:border-purple-900",
  },
  {
    id: 6,
    name: "Mindfulness Journal",
    category: "Accessories",
    desc: "180-page guided recovery journal with daily prompts, gratitude pages, and milestone trackers.",
    price: 28.99,
    karmaPrice: 290,
    rating: 5.0,
    reviews: 211,
    emoji: "📓",
    badge: "Community Pick",
    badgeColor: "text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-900",
  },
];

const categories = ["All", "Drinkware", "Apparel", "Accessories"];

export default function StoreSection() {
  const [active, setActive] = useState("All");
  const [added, setAdded] = useState<number | null>(null);

  const list = active === "All" ? products : products.filter((p) => p.category === active);

  const addToCart = (id: number) => {
    setAdded(id);
    setTimeout(() => setAdded(null), 2000);
  };

  return (
    <section id="store" className="py-24 bg-gray-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="section-label">Recovery Store</span>
          <h2 className="section-heading mb-4">Wear your recovery pride</h2>
          <p className="section-sub">
            Quality merchandise that celebrates your journey. Use KarmaCoins or pay directly.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 ${
                active === cat
                  ? "bg-indigo-600 text-white"
                  : "bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-400 hover:border-indigo-300 dark:hover:border-indigo-700"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p) => (
            <div key={p.id} className="card card-hover rounded-2xl overflow-hidden flex flex-col">
              {/* Product image */}
              <div className="h-44 bg-gray-50 dark:bg-slate-800 flex items-center justify-center
                              border-b border-gray-100 dark:border-slate-700 relative">
                <span className="text-7xl">{p.emoji}</span>
                <span className={`absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded-full border ${p.badgeColor}`}>
                  {p.badge}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="text-xs text-gray-400 dark:text-slate-500 font-medium uppercase tracking-wider mb-1">
                  {p.category}
                </div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1.5">{p.name}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed mb-3 flex-1">{p.desc}</p>

                <div className="flex items-center gap-1.5 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12}
                      className={i < Math.floor(p.rating) ? "text-amber-400 fill-amber-400" : "text-gray-200 dark:text-slate-700"} />
                  ))}
                  <span className="text-xs text-gray-400 dark:text-slate-500 ml-1">
                    {p.rating} ({p.reviews})
                  </span>
                </div>

                <div className="flex items-end justify-between mb-4">
                  <div>
                    <div className="text-xl font-bold text-gray-900 dark:text-white">${p.price}</div>
                    <div className="flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400 mt-0.5">
                      <Coins size={11} /> or {p.karmaPrice} KC
                    </div>
                  </div>
                </div>

                <button onClick={() => addToCart(p.id)}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg
                              font-semibold text-sm transition-all duration-200 ${
                    added === p.id
                      ? "bg-emerald-500 text-white"
                      : "btn-primary"
                  }`}>
                  {added === p.id ? (
                    "✓ Added!"
                  ) : (
                    <><ShoppingCart size={15} /> Add to Cart</>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button className="btn-outline px-8 py-2.5">View All Products</button>
        </div>
      </div>
    </section>
  );
}
