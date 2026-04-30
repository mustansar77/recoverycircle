import { Users, TrendingUp, Zap, Target, ShoppingCart, Gift } from "lucide-react";

const earnWays = [
  {
    icon: Users,
    title: "Host Meetings",
    desc: "Earn KarmaCoins for every 10 paid attendees in your session.",
    coins: "10–50 KC",
    color: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-50 dark:bg-indigo-950/50 border-indigo-100 dark:border-indigo-900",
  },
  {
    icon: TrendingUp,
    title: "Attend Meetings",
    desc: "Show up and participate — get rewarded for your commitment.",
    coins: "5 KC",
    color: "text-teal-600 dark:text-teal-400",
    bg: "bg-teal-50 dark:bg-teal-950/50 border-teal-100 dark:border-teal-900",
  },
  {
    icon: Zap,
    title: "Refer Users",
    desc: "Invite friends to join RecoveryCircle and earn for every sign-up.",
    coins: "25 KC",
    color: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-50 dark:bg-purple-950/50 border-purple-100 dark:border-purple-900",
  },
  {
    icon: Target,
    title: "Complete Challenges",
    desc: "Monthly recovery challenges with milestone rewards.",
    coins: "Up to 100 KC",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/50 border-amber-100 dark:border-amber-900",
  },
];

const spendWays = [
  {
    icon: ShoppingCart,
    title: "Purchase in Store",
    desc: "Redeem KarmaCoins for merchandise in our wellness store.",
  },
  {
    icon: Gift,
    title: "Gift KarmaCoins",
    desc: "Share your coins with friends or community members who need a boost.",
  },
];

export default function KarmaCoinsSection() {
  return (
    <section id="karmacoins" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label">KarmaCoins</span>
          <h2 className="section-heading mb-4">Every action earns rewards</h2>
          <p className="section-sub">
            KarmaCoins are virtual credits that power the RecoveryCircle economy.
            The more you participate and lead, the more you earn — and give back.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Earn */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
              <TrendingUp size={18} className="text-indigo-500" /> Ways to Earn
            </h3>
            <div className="space-y-3">
              {earnWays.map(({ icon: Icon, title, desc, coins, color, bg }) => (
                <div key={title} className="card card-hover rounded-xl p-4 flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg ${bg} border flex items-center justify-center shrink-0`}>
                    <Icon size={18} className={color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{title}</span>
                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400
                                       bg-amber-50 dark:bg-amber-950/50 border border-amber-100 dark:border-amber-900
                                       px-2 py-0.5 rounded-md shrink-0">
                        {coins}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Use + visual */}
          <div>
            {/* KarmaCoin visual */}
            <div className="card rounded-2xl p-6 mb-5 bg-gradient-to-br
                            from-amber-50 to-orange-50
                            dark:from-amber-950/20 dark:to-orange-950/20
                            border-amber-100 dark:border-amber-900/50">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500
                                flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-black text-white font-display">KC</span>
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">KarmaCoin</div>
                  <div className="text-sm text-gray-500 dark:text-slate-400">Virtual recovery currency</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Total Issued", value: "12.4M" },
                  { label: "Redeemed", value: "8.9M" },
                  { label: "In Circulation", value: "3.5M" },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center p-3 rounded-lg
                                              bg-white/70 dark:bg-slate-800/60
                                              border border-amber-100 dark:border-amber-900/40">
                    <div className="text-lg font-bold text-amber-600 dark:text-amber-400">{value}</div>
                    <div className="text-xs text-gray-500 dark:text-slate-500 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Gift size={18} className="text-indigo-500" /> Ways to Use
            </h3>
            <div className="space-y-3 mb-6">
              {spendWays.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card card-hover rounded-xl p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/50
                                  border border-amber-100 dark:border-amber-900 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">{title}</div>
                    <div className="text-xs text-gray-500 dark:text-slate-400">{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* New member bonus */}
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/60
                            bg-amber-50 dark:bg-amber-950/20 p-4 text-center">
              <div className="text-2xl mb-2">🎁</div>
              <div className="text-sm font-bold text-gray-900 dark:text-white mb-1">New Member Bonus</div>
              <div className="text-xs text-gray-500 dark:text-slate-400 mb-3">
                Sign up today and receive{" "}
                <span className="text-amber-600 dark:text-amber-400 font-bold">100 free KarmaCoins</span>
              </div>
              <a href="https://recoverycircleapp.vercel.app/login"
                className="btn-primary text-xs py-2 px-5"
                style={{ background: "linear-gradient(135deg,#f59e0b,#f97316)" }}>
                Claim Free KarmaCoins
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
