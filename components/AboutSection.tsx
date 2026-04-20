"use client";

import { Heart, Shield, Globe, Zap } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Compassionate Support",
    desc: "A safe, stigma-free space where every story is honored and every struggle understood.",
    color: "text-rose-400",
    bg: "bg-rose-500/10 border-rose-500/20",
  },
  {
    icon: Shield,
    title: "Trusted & Secure",
    desc: "HIPAA-conscious design with end-to-end encrypted sessions. Your privacy is our priority.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10 border-indigo-500/20",
  },
  {
    icon: Globe,
    title: "Nationwide Community",
    desc: "Connect with thousands of members and certified leaders across every U.S. state.",
    color: "text-teal-400",
    bg: "bg-teal-500/10 border-teal-500/20",
  },
  {
    icon: Zap,
    title: "Rewarding Progress",
    desc: "Our KarmaCoin system ensures every milestone — big or small — is recognized and celebrated.",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-indigo-500/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="section-tag justify-center mx-auto">
            About RecoveryCircle
          </div>
          <h2 className="text-4xl xl:text-5xl font-black font-display leading-tight mb-6">
            We believe{" "}
            <span className="gradient-text">recovery is better</span>
            <br />
            when you&apos;re not alone
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            RecoveryCircle is an American-based platform dedicated to making
            peer support accessible, rewarding, and transformative. We connect
            people in recovery with certified facilitators and a global
            community that truly understands.
          </p>
        </div>

        {/* Split layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left visual */}
          <div className="relative">
            <div className="glass gradient-border rounded-3xl p-8 relative overflow-hidden">
              {/* Background glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl" />

              <div className="relative">
                <div className="text-6xl font-black font-display gradient-text mb-4 leading-none">
                  10+
                </div>
                <div className="text-xl font-semibold text-white mb-2">
                  Years Changing Lives
                </div>
                <div className="text-slate-400 text-sm mb-8">
                  Since 2014, we&apos;ve helped tens of thousands of Americans
                  reclaim their lives through community-powered recovery.
                </div>

                {/* Progress bars */}
                {[
                  { label: "Meeting Satisfaction", value: 97 },
                  { label: "Member Retention Rate", value: 83 },
                  { label: "Recovery Milestone Achievement", value: 74 },
                ].map(({ label, value }) => (
                  <div key={label} className="mb-5">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400">{label}</span>
                      <span className="text-white font-semibold">{value}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-500 transition-all duration-1000"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating testimonial */}
            <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-4 max-w-[240px] border border-white/8 animate-float shadow-card">
              <div className="flex gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-3.5 h-3.5 text-amber-400 fill-amber-400"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                &quot;RecoveryCircle gave me back my sense of community when I
                needed it most.&quot;
              </p>
              <div className="mt-2 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-teal-400" />
                <span className="text-xs text-slate-500">— M. Thompson, TX</span>
              </div>
            </div>
          </div>

          {/* Right text */}
          <div>
            <h3 className="text-3xl font-bold font-display text-white mb-4">
              What We Do
            </h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              We provide a full ecosystem of recovery tools — from live virtual
              meetings and professional certifications, to a rewards system that
              makes every step of your journey feel meaningful.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              Our platform is designed for both those seeking support and those
              who want to give it back. Become a certified meeting leader, earn
              KarmaCoins, and build a recovery career that helps others while
              sustaining your own healing.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "50K+", l: "Active Members" },
                { n: "2,500+", l: "Certified Leaders" },
                { n: "200K+", l: "Meetings Hosted" },
                { n: "$2M+", l: "KarmaCoins Earned" },
              ].map(({ n, l }) => (
                <div
                  key={l}
                  className="glass rounded-xl p-4 border border-white/5"
                >
                  <div className="text-2xl font-black font-display gradient-text">
                    {n}
                  </div>
                  <div className="text-sm text-slate-500 mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ icon: Icon, title, desc, color, bg }) => (
            <div
              key={title}
              className="glass glass-hover rounded-2xl p-6 border border-white/5"
            >
              <div
                className={`w-12 h-12 rounded-xl ${bg} border flex items-center justify-center mb-4`}
              >
                <Icon size={22} className={color} />
              </div>
              <h4 className="text-base font-bold text-white mb-2">{title}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
