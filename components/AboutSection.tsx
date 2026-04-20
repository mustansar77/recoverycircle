import { Heart, Shield, Globe, Zap } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Compassionate Support",
    desc: "A safe, stigma-free space where every story is honored and every struggle understood.",
    color: "text-rose-500 dark:text-rose-400",
    bg: "bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/60",
  },
  {
    icon: Shield,
    title: "Trusted & Secure",
    desc: "HIPAA-conscious design with end-to-end encrypted sessions. Your privacy is our priority.",
    color: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-100 dark:border-indigo-900/60",
  },
  {
    icon: Globe,
    title: "Nationwide Community",
    desc: "Connect with thousands of members and certified leaders across every U.S. state.",
    color: "text-teal-600 dark:text-teal-400",
    bg: "bg-teal-50 dark:bg-teal-950/40 border-teal-100 dark:border-teal-900/60",
  },
  {
    icon: Zap,
    title: "Rewarding Progress",
    desc: "Our KarmaCoin system ensures every milestone — big or small — is recognized and celebrated.",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/60",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="section-label">About RecoveryCircle</span>
          <h2 className="section-heading mb-4">
            Recovery is better<br />when you&apos;re not alone
          </h2>
          <p className="section-sub">
            RecoveryCircle is an American-based platform making peer support accessible,
            rewarding, and transformative — connecting people with certified facilitators
            and a community that truly understands.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left — stats */}
          <div className="card rounded-2xl p-8">
            <div className="text-5xl font-black font-display gradient-text mb-2 leading-none">10+</div>
            <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Years Changing Lives</div>
            <div className="text-sm text-gray-500 dark:text-slate-400 mb-8">
              Since 2014, we&apos;ve helped tens of thousands of Americans reclaim their lives
              through community-powered recovery.
            </div>

            {[
              { label: "Meeting Satisfaction", value: 97 },
              { label: "Member Retention Rate", value: 83 },
              { label: "Recovery Milestone Achievement", value: 74 },
            ].map(({ label, value }) => (
              <div key={label} className="mb-5">
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600 dark:text-slate-400">{label}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{value}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-500"
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            ))}

            {/* Testimonial */}
            <div className="mt-6 pt-6 border-t border-gray-100 dark:border-slate-800">
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-600 dark:text-slate-400 italic">
                &quot;RecoveryCircle gave me back my sense of community when I needed it most.&quot;
              </p>
              <div className="mt-2 text-xs text-gray-400 dark:text-slate-500">— M. Thompson, Austin TX</div>
            </div>
          </div>

          {/* Right — what we do */}
          <div>
            <h3 className="text-2xl font-bold font-display text-gray-900 dark:text-white mb-4">
              What We Do
            </h3>
            <p className="text-gray-500 dark:text-slate-400 leading-relaxed mb-4">
              We provide a full ecosystem of recovery tools — from live virtual meetings and
              professional certifications, to a rewards system that makes every step of your
              journey feel meaningful.
            </p>
            <p className="text-gray-500 dark:text-slate-400 leading-relaxed mb-8">
              Our platform is designed for both those seeking support and those who want to
              give it back. Become a certified meeting leader, earn KarmaCoins, and build a
              recovery career while sustaining your own healing.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "50K+", l: "Active Members" },
                { n: "2,500+", l: "Certified Leaders" },
                { n: "200K+", l: "Meetings Hosted" },
                { n: "$2M+", l: "KarmaCoins Earned" },
              ].map(({ n, l }) => (
                <div key={l} className="card rounded-xl p-4">
                  <div className="text-2xl font-black font-display text-indigo-600 dark:text-indigo-400">{n}</div>
                  <div className="text-sm text-gray-500 dark:text-slate-500 mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map(({ icon: Icon, title, desc, color, bg }) => (
            <div key={title} className="card card-hover rounded-xl p-5">
              <div className={`w-10 h-10 rounded-lg ${bg} border flex items-center justify-center mb-4`}>
                <Icon size={20} className={color} />
              </div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1.5">{title}</h4>
              <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
