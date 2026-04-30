import { ArrowRight, Lock, CheckCircle2 } from "lucide-react";

const levels = [
  {
    level: 1,
    title: "Fresh Start Guide",
    subtitle: "Foundation Level",
    description: "Basics of running a supportive meeting.",
    requirement: "Complete Basics of Recovery Leadership.",
    benefits: "Eligible to lead meetings and earn KarmaCoins.",
    emoji: "🌱",
    coins: "+50 KC/meeting",
    colorDot: "bg-emerald-500",
    colorText: "text-emerald-600 dark:text-emerald-400",
    colorBadge: "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-100 dark:border-emerald-900 text-emerald-700 dark:text-emerald-400",
  },
  {
    level: 2,
    title: "Pathway Pioneer",
    subtitle: "Intermediate Level",
    description: "Advanced communication and group management.",
    requirement: "Complete Advanced Facilitation Techniques.",
    benefits: "Higher KarmaCoin earnings; mentor eligibility.",
    emoji: "🧭",
    coins: "+100 KC/meeting",
    colorDot: "bg-blue-500",
    colorText: "text-blue-600 dark:text-blue-400",
    colorBadge: "bg-blue-50 dark:bg-blue-950/50 border-blue-100 dark:border-blue-900 text-blue-700 dark:text-blue-400",
  },
  {
    level: 3,
    title: "Community Connector",
    subtitle: "Advanced Level",
    description: "Focus on expanding networks and empowering others.",
    requirement: "Lead 10 meetings with 5+ paid participants.",
    benefits: "Featured leader; earn bonus KarmaCoins.",
    emoji: "🤝",
    coins: "+200 KC/meeting",
    colorDot: "bg-purple-500",
    colorText: "text-purple-600 dark:text-purple-400",
    colorBadge: "bg-purple-50 dark:bg-purple-950/50 border-purple-100 dark:border-purple-900 text-purple-700 dark:text-purple-400",
  },
  {
    level: 4,
    title: "Hope Ambassador",
    subtitle: "Expert Level",
    description: "Recognizes leaders supporting larger groups and resources.",
    requirement: "Lead 20 meetings; contribute educational content.",
    benefits: "Personalized certificate; lead special events.",
    emoji: "🌟",
    coins: "+350 KC/meeting",
    colorDot: "bg-amber-500",
    colorText: "text-amber-600 dark:text-amber-400",
    colorBadge: "bg-amber-50 dark:bg-amber-950/50 border-amber-100 dark:border-amber-900 text-amber-700 dark:text-amber-400",
  },
  {
    level: 5,
    title: "Recovery Visionary",
    subtitle: "Elite Level",
    description: "The highest level for exceptional commitment to recovery.",
    requirement: "Lead 50+ meetings; mentor 5+ leaders.",
    benefits: "Lifetime certification; exclusive rewards.",
    emoji: "👑",
    coins: "+500 KC/meeting",
    colorDot: "bg-rose-500",
    colorText: "text-rose-600 dark:text-rose-400",
    colorBadge: "bg-rose-50 dark:bg-rose-950/50 border-rose-100 dark:border-rose-900 text-rose-700 dark:text-rose-400",
    elite: true,
  },
];

export default function CertificationSection() {
  return (
    <section id="certifications" className="py-24 bg-gray-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label">Certifications</span>
          <h2 className="section-heading mb-4">
            Grow from Guide to Visionary
          </h2>
          <p className="section-sub">
            Five certification levels that turn committed members into recognized recovery leaders,
            with increasing earning potential at every step.
          </p>
        </div>

        {/* Level cards */}
        <div className="space-y-4 mb-12">
          {levels.map((cert) => (
            <div key={cert.level}
              className="card card-hover rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-5">
              {/* Level number + icon */}
              <div className="flex items-center gap-3 shrink-0">
                <div className={`w-1 h-14 rounded-full ${cert.colorDot}`} />
                <div className="text-center w-10">
                  <div className="text-2xl">{cert.emoji}</div>
                  <div className={`text-xs font-bold ${cert.colorText}`}>L{cert.level}</div>
                </div>
              </div>

              {/* Main content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">{cert.title}</h3>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${cert.colorBadge}`}>
                    {cert.subtitle}
                  </span>
                  {cert.elite && (
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full
                                     bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900
                                     text-rose-600 dark:text-rose-400">
                      ⭐ Elite
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 dark:text-slate-400 mb-3">{cert.description}</p>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-2">
                    <Lock size={13} className="text-gray-400 dark:text-slate-500 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wide mb-0.5">
                        Requirement
                      </div>
                      <div className="text-xs text-gray-600 dark:text-slate-300">{cert.requirement}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={13} className="text-emerald-500 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wide mb-0.5">
                        Benefits
                      </div>
                      <div className="text-xs text-gray-600 dark:text-slate-300">{cert.benefits}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Coins */}
              <div className="shrink-0 text-right">
                <span className="inline-block text-sm font-bold
                                 bg-amber-50 dark:bg-amber-950/50
                                 border border-amber-100 dark:border-amber-900
                                 text-amber-700 dark:text-amber-400
                                 px-3 py-1.5 rounded-lg">
                  {cert.coins}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a href="https://recoverycircleapp.vercel.app/login" className="btn-primary px-8 py-3 text-base gap-2">
            Start Certification <ArrowRight size={16} />
          </a>
          <p className="mt-3 text-sm text-gray-400 dark:text-slate-500">
            Begin at Level 1 — progress at your own pace
          </p>
        </div>
      </div>
    </section>
  );
}
