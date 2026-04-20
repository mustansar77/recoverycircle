"use client";

import { Coins, TrendingUp, Gift, ShoppingCart, Users, Target, Zap } from "lucide-react";

const earnWays = [
  {
    icon: Users,
    title: "Host Meetings",
    desc: "Earn KarmaCoins for every 10 paid attendees in your meeting.",
    coins: "10–50 KC",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10 border-indigo-500/20",
  },
  {
    icon: TrendingUp,
    title: "Attend Meetings",
    desc: "Show up, participate, and get rewarded for your commitment.",
    coins: "5 KC",
    color: "text-teal-400",
    bg: "bg-teal-500/10 border-teal-500/20",
  },
  {
    icon: Zap,
    title: "Refer Users",
    desc: "Invite friends to join RecoveryCircle and earn for every sign-up.",
    coins: "25 KC",
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
  },
  {
    icon: Target,
    title: "Complete Challenges",
    desc: "Monthly recovery challenges with milestone rewards.",
    coins: "Up to 100 KC",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
  },
];

const spendWays = [
  {
    icon: ShoppingCart,
    title: "Purchase in Store",
    desc: "Redeem KarmaCoins for merchandise in our wellness store.",
    action: "Shop Now",
  },
  {
    icon: Gift,
    title: "Gift KarmaCoins",
    desc: "Share your coins with friends or community members who need a boost.",
    action: "Gift Coins",
  },
];

export default function KarmaCoinsSection() {
  return (
    <section id="karmacoins" className="relative py-28 overflow-hidden">
      {/* Gold glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            style={{
              background: "rgba(245,158,11,0.1)",
              border: "1px solid rgba(245,158,11,0.25)",
              color: "#fbbf24",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              fontSize: "13px",
            }}
          >
            <Coins size={14} />
            KarmaCoins
          </div>
          <h2 className="text-4xl xl:text-5xl font-black font-display leading-tight mb-5">
            Every action{" "}
            <span className="gradient-text-gold">earns rewards</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            KarmaCoins are virtual credits that power the RecoveryCircle economy.
            The more you participate and lead, the more you earn — and the more
            you can give back.
          </p>
        </div>

        {/* Main visual + explainer */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left: KarmaCoin visual */}
          <div className="relative">
            <div className="glass rounded-3xl p-8 border border-amber-500/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent" />

              {/* Coin illustration */}
              <div className="relative flex justify-center mb-8">
                <div className="relative">
                  {/* Outer ring */}
                  <div className="w-48 h-48 rounded-full border-4 border-amber-500/20 flex items-center justify-center animate-spin-slow">
                    <div className="w-36 h-36 rounded-full border-4 border-amber-400/30 flex items-center justify-center">
                      <div className="w-28 h-28 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-glow-gold">
                        <div className="text-center">
                          <div className="text-4xl font-black text-white font-display leading-none">
                            KC
                          </div>
                          <div className="text-xs text-white/70 font-medium">
                            KarmaCoin
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Orbit dots */}
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <div
                      key={deg}
                      className="absolute w-3 h-3 rounded-full bg-amber-400"
                      style={{
                        top: "50%",
                        left: "50%",
                        transform: `rotate(${deg}deg) translateX(90px) translateY(-50%)`,
                        opacity: 0.4 + (deg / 300) * 0.6,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 relative">
                {[
                  { label: "Total Issued", value: "12.4M" },
                  { label: "Redeemed", value: "8.9M" },
                  { label: "In Circulation", value: "3.5M" },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="text-center p-3 rounded-xl bg-amber-500/5 border border-amber-500/10"
                  >
                    <div className="text-xl font-black font-display text-amber-400">
                      {value}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating notification */}
            <div className="absolute -bottom-4 right-4 glass rounded-2xl p-4 border border-amber-500/20 animate-float shadow-card">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center font-bold text-white text-sm">
                  +50
                </div>
                <div>
                  <div className="text-sm font-bold text-white">
                    KarmaCoins Earned!
                  </div>
                  <div className="text-xs text-slate-500">
                    Morning Gratitude meeting
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Ways to earn */}
          <div>
            <h3 className="text-2xl font-bold font-display text-white mb-6 flex items-center gap-2">
              <TrendingUp className="text-amber-400" size={22} />
              Ways to Earn
            </h3>
            <div className="space-y-4 mb-10">
              {earnWays.map(({ icon: Icon, title, desc, coins, color, bg }) => (
                <div
                  key={title}
                  className="glass glass-hover rounded-2xl p-4 border border-white/5 flex items-start gap-4"
                >
                  <div
                    className={`w-11 h-11 rounded-xl ${bg} border flex items-center justify-center shrink-0`}
                  >
                    <Icon size={20} className={color} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-bold text-white">
                        {title}
                      </span>
                      <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-1 rounded-lg">
                        {coins}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-bold font-display text-white mb-6 flex items-center gap-2">
              <Gift className="text-amber-400" size={22} />
              Ways to Use
            </h3>
            <div className="space-y-4">
              {spendWays.map(({ icon: Icon, title, desc, action }) => (
                <div
                  key={title}
                  className="glass glass-hover rounded-2xl p-4 border border-white/5 flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-amber-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-white mb-0.5">
                      {title}
                    </div>
                    <div className="text-xs text-slate-400">{desc}</div>
                  </div>
                  <button className="shrink-0 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors">
                    {action} →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom banner */}
        <div className="glass rounded-3xl p-8 border border-amber-500/10 bg-gradient-to-r from-amber-500/5 to-orange-500/5 text-center">
          <div className="text-5xl mb-4">🎁</div>
          <h3 className="text-2xl font-bold font-display text-white mb-2">
            New Member Bonus
          </h3>
          <p className="text-slate-400 mb-6 max-w-md mx-auto">
            Sign up today and receive{" "}
            <span className="text-amber-400 font-bold">100 free KarmaCoins</span>{" "}
            to kickstart your recovery journey.
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
            style={{ background: "linear-gradient(135deg, #f59e0b 0%, #f97316 100%)", boxShadow: "0 8px 30px rgba(245,158,11,0.3)" }}>
            Claim Your Free KarmaCoins
          </button>
        </div>
      </div>
    </section>
  );
}
