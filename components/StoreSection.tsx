"use client";

import { useState } from "react";
import { ShoppingCart, Star, Coins, ArrowRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Recovery Journey Mug",
    category: "Drinkware",
    desc: "Start your morning with intention. This premium ceramic mug features an inspiring recovery message.",
    price: 24.99,
    karmaPrice: 250,
    rating: 4.9,
    reviews: 128,
    emoji: "☕",
    gradient: "from-amber-600/20 to-orange-600/20",
    badge: "Best Seller",
    badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
  {
    id: 2,
    name: "Hope Horizon Tee",
    category: "Apparel",
    desc: "Soft, breathable unisex T-shirt with our signature 'One Day at a Time' design. Available in all sizes.",
    price: 34.99,
    karmaPrice: 350,
    rating: 4.8,
    reviews: 94,
    emoji: "👕",
    gradient: "from-indigo-600/20 to-purple-600/20",
    badge: "New",
    badgeColor: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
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
    gradient: "from-teal-600/20 to-cyan-600/20",
    badge: "Popular",
    badgeColor: "text-teal-400 bg-teal-500/10 border-teal-500/20",
  },
  {
    id: 4,
    name: "Clarity Water Bottle",
    category: "Drinkware",
    desc: "32oz insulated stainless steel bottle. Keep hydrated and inspired with daily affirmations on the side.",
    price: 42.99,
    karmaPrice: 430,
    rating: 4.9,
    reviews: 176,
    emoji: "🫙",
    gradient: "from-blue-600/20 to-teal-600/20",
    badge: "Top Rated",
    badgeColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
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
    gradient: "from-purple-600/20 to-pink-600/20",
    badge: "Fan Fave",
    badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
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
    gradient: "from-rose-600/20 to-orange-600/20",
    badge: "Community Pick",
    badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  },
];

const categories = ["All", "Drinkware", "Apparel", "Accessories"];

export default function StoreSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [addedToCart, setAddedToCart] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const handleAddToCart = (id: number) => {
    setAddedToCart(id);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  return (
    <section id="store" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0f1e]/40 to-transparent" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="section-tag justify-center mx-auto">
            <ShoppingCart size={14} /> Recovery Store
          </div>
          <h2 className="text-4xl xl:text-5xl font-black font-display leading-tight mb-5">
            Wear your{" "}
            <span className="gradient-text">recovery pride</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Quality merchandise that celebrates your journey. Use KarmaCoins or
            pay directly — every purchase supports our community.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-glow"
                  : "glass border border-white/10 text-slate-400 hover:text-white hover:border-indigo-500/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="glass glass-hover rounded-3xl overflow-hidden border border-white/5 group flex flex-col"
            >
              {/* Product image area */}
              <div
                className={`h-52 bg-gradient-to-br ${product.gradient} flex items-center justify-center relative overflow-hidden`}
              >
                <div className="absolute inset-0 opacity-10">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute rounded-full border border-white/30"
                      style={{
                        width: `${(i + 1) * 120}px`,
                        height: `${(i + 1) * 120}px`,
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                      }}
                    />
                  ))}
                </div>
                <div className="relative text-8xl group-hover:scale-110 transition-transform duration-500">
                  {product.emoji}
                </div>
                <div
                  className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full border ${product.badgeColor}`}
                >
                  {product.badge}
                </div>
              </div>

              {/* Card content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">
                  {product.category}
                </div>
                <h3 className="text-lg font-bold font-display text-white mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-1">
                  {product.desc}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className={
                        i < Math.floor(product.rating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-600"
                      }
                    />
                  ))}
                  <span className="text-xs text-slate-500 ml-1">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Price row */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-black font-display text-white">
                      ${product.price}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-amber-400 mt-0.5">
                      <Coins size={11} />
                      <span>or {product.karmaPrice} KarmaCoins</span>
                    </div>
                  </div>
                </div>

                {/* Add to cart */}
                <button
                  onClick={() => handleAddToCart(product.id)}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    addedToCart === product.id
                      ? "bg-emerald-500 text-white"
                      : "btn-primary"
                  }`}
                >
                  {addedToCart === product.id ? (
                    <>
                      <span className="relative z-10">✓ Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={16} className="relative z-10" />
                      <span className="relative z-10">Add to Cart</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Store CTA */}
        <div className="mt-12 text-center">
          <button className="btn-outline gap-2 px-8 py-3.5">
            View All Products
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
