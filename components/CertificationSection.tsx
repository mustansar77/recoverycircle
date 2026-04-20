"use client";

import { ArrowRight, Lock, CheckCircle2, Star, Award } from "lucide-react";

const levels = [
  {
    level: 1,
    title: "Fresh Start Guide",
    subtitle: "Foundation Level",
    description: "Basics of running a supportive meeting.",
    requirement: "Complete Basics of Recovery Leadership.",
    benefits: "Eligible to lead meetings and earn KarmaCoins.",
    color: "cert-fresh",
    borderColor: "border-emerald-500/30",
    glowColor: "rgba(16,185,129,0.2)",
    textColor: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    icon: "🌱",
    coins: "+50 KC/meeting",
  },
  {
    level: 2,
    title: "Pathway Pioneer",
    subtitle: "Intermediate Level",
    description: "Advanced communication and group management.",
    requirement: "Complete Advanced Facilitation Techniques.",
    benefits: "Higher KarmaCoin earnings; mentor eligibility.",
    color: "cert-pathway",
    borderColor: "border-blue-500/30",
    glowColor: "rgba(59,130,246,0.2)",
    textColor: "text-blue-400",
    bgColor: "bg-blue-500/10",
    icon: "🧭",
    coins: "+100 KC/meeting",
  },
  {
    level: 3,
    title: "Community Connector",
    subtitle: "Advanced Level",
    description: "Focus on expanding networks and empowering others.",
    requirement: "Lead 10 meetings with 5+ paid participants.",
    benefits: "Featured leader; earn bonus KarmaCoins.",
    color: "cert-community",
    borderColor: "border-purple-500/30",
    glowColor: "rgba(139,92,246,0.2)",
    textColor: "text-purple-400",
    bgColor: "bg-purple-500/10",
    icon: "🤝",
    coins: "+200 KC/meeting",
  },
  {
    level: 4,
    title: "Hope Ambassador",
    subtitle: "Expert Level",
    description:
      "Recognizes leaders supporting larger groups and resources.",
    requirement: "Lead 20 meetings; contribute educational content.",
    benefits: "Personalized certificate; lead special events.",
    color: "cert-hope",
    borderColor: "border-amber-500/30",
    glowColor: "rgba(245,158,11,0.2)",
    textColor: "text-amber-400",
    bgColor: "bg-amber-500/10",
    icon: "🌟",
    coins: "+350 KC/meeting",
  },
  {
    level: 5,
    title: "Recovery Visionary",
    subtitle: "Elite Level",
    description: "The highest level for exceptional commitment to recovery.",
    requirement: "Lead 50+ meetings; mentor 5+ leaders.",
    benefits: "Lifetime certification; exclusive rewards.",
    color: "cert-visionary",
    borderColor: "border-rose-500/30",
    glowColor: "rgba(239,68,68,0.2)",
    textColor: "text-rose-400",
    bgColor: "bg-rose-500/10",
    icon: "👑",
    coins: "+500 KC/meeting",
    elite: true,
  },
];

export default function CertificationSection() {
  return (
    <section id="certifications" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 dot-pattern opacity-25" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-indigo-900/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="section-tag justify-center mx-auto">
            <Award size={14} /> Certifications
          </div>
          <h2 className="text-4xl xl:text-5xl font-black font-display leading-tight mb-5">
            Grow from <span className="gradient-text">Guide to Visionary</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Our five-level certification program turns committed members into
            recognized recovery leaders. Each level unlocks higher earning
            potential, prestige, and exclusive platform features.
          </p>
        </div>

        {/* Certification path visual */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-px bg-gradient-to-b from-emerald-500/40 via-purple-500/40 to-rose-500/40 -translate-x-1/2" />

          <div className="space-y-6">
            {levels.map((cert, i) => (
              <div
                key={cert.level}
                className={`relative group ${i % 2 === 0 ? "lg:mr-[calc(50%+2rem)]" : "lg:ml-[calc(50%+2rem)]"}`}
              >
                {/* Connector dot */}
                <div
                  className={`hidden lg:flex absolute ${i % 2 === 0 ? "-right-[2.75rem]" : "-left-[2.75rem]"} top-1/2 -translate-y-1/2 w-5 h-5 rounded-full ${cert.color} items-center justify-center z-10 border-2 border-[#080d1a]`}
                />

                <div
                  className="glass glass-hover rounded-3xl p-6 border relative overflow-hidden"
                  style={{ borderColor: cert.borderColor.replace("border-", "").replace("/30", "") + "33" }}
                >
                  {/* Glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                    style={{
                      background: `radial-gradient(ellipse at ${i % 2 === 0 ? "100% 50%" : "0% 50%"}, ${cert.glowColor}, transparent 70%)`,
                    }}
                  />

                  {cert.elite && (
                    <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-rose-600/20 to-orange-600/20 border border-rose-500/30">
                      <Star size={12} className="text-rose-400 fill-rose-400" />
                      <span className="text-xs font-bold text-rose-400">
                        Elite
                      </span>
                    </div>
                  )}

                  <div className="relative flex items-start gap-5">
                    {/* Icon & Level */}
                    <div className="shrink-0">
                      <div
                        className={`w-16 h-16 rounded-2xl ${cert.color} flex items-center justify-center text-2xl shadow-lg`}
                      >
                        {cert.icon}
                      </div>
                      <div
                        className={`mt-2 text-center text-xs font-bold ${cert.textColor}`}
                      >
                        Level {cert.level}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-xs font-semibold uppercase tracking-widest ${cert.textColor} mb-0.5`}
                      >
                        {cert.subtitle}
                      </div>
                      <h3 className="text-xl font-bold font-display text-white mb-1">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-slate-400 mb-4">
                        {cert.description}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-3">
                        <div
                          className={`${cert.bgColor} rounded-xl p-3 border ${cert.borderColor}`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Lock size={12} className={cert.textColor} />
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                              Requirements
                            </span>
                          </div>
                          <p className="text-xs text-slate-300">
                            {cert.requirement}
                          </p>
                        </div>
                        <div className="bg-white/3 rounded-xl p-3 border border-white/5">
                          <div className="flex items-center gap-2 mb-1">
                            <CheckCircle2
                              size={12}
                              className="text-emerald-400"
                            />
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                              Benefits
                            </span>
                          </div>
                          <p className="text-xs text-slate-300">
                            {cert.benefits}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Coins badge */}
                    <div className="hidden sm:flex shrink-0 flex-col items-end gap-2">
                      <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-400">
                        {cert.coins}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="glass inline-block rounded-2xl p-8 border border-white/5 max-w-lg w-full">
            <div className="text-3xl mb-3">🎓</div>
            <h3 className="text-xl font-bold font-display text-white mb-2">
              Ready to Get Certified?
            </h3>
            <p className="text-sm text-slate-400 mb-6">
              Start with Level 1 and climb to Recovery Visionary. Your community
              needs leaders like you.
            </p>
            <button className="btn-primary w-full justify-center">
              <span>Start Certification</span>
              <ArrowRight size={18} className="relative z-10" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

