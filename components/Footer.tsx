import Link from "next/link";
import { Circle, Heart } from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "Virtual Meetings", href: "#meetings" },
    { label: "Certifications", href: "#certifications" },
    { label: "KarmaCoins", href: "#karmacoins" },
    { label: "Recovery Store", href: "#store" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Our Mission", href: "#about" },
    { label: "Careers", href: "/careers" },
    { label: "Press Kit", href: "/press" },
    { label: "Blog", href: "/blog" },
  ],
  Support: [
    { label: "Help Center", href: "/help" },
    { label: "Contact Us", href: "#contact" },
    { label: "Community Guidelines", href: "/guidelines" },
    { label: "Report an Issue", href: "/report" },
    { label: "Accessibility", href: "/accessibility" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "HIPAA Notice", href: "/hipaa" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      {/* Top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
      <div className="absolute inset-0 dot-pattern opacity-15" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Main footer content */}
        <div className="py-16 grid lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center">
                <Circle className="w-5 h-5 text-white fill-white/30" />
              </div>
              <span
                className="text-xl font-bold font-display"
                style={{
                  background:
                    "linear-gradient(135deg, #e0e7ff 0%, #818cf8 50%, #2dd4bf 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                RecoveryCircle
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-xs">
              America&apos;s premier virtual recovery community. Healing
              together, one meeting at a time since 2014.
            </p>

            {/* Crisis line */}
            <div className="glass rounded-xl p-4 border border-rose-500/20 bg-rose-500/5">
              <div className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-1">
                Crisis Support
              </div>
              <div className="text-sm font-bold text-white">
                988 Suicide & Crisis Lifeline
              </div>
              <div className="text-xs text-slate-400">
                Call or text <span className="text-white font-semibold">988</span> — Available 24/7
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <div className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-4">
                {category}
              </div>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-slate-500 hover:text-white transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="py-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-sm font-bold text-white mb-1">
              Join our newsletter
            </div>
            <div className="text-xs text-slate-500">
              Recovery tips, community news, and platform updates.
            </div>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="input-field md:w-64 text-sm py-2.5"
            />
            <button className="btn-primary text-sm py-2.5 px-5 whitespace-nowrap">
              <span>Subscribe</span>
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-1">
            © {new Date().getFullYear()} RecoveryCircle, Inc. All rights reserved. Made with
            <Heart size={11} className="text-rose-500 fill-rose-500 mx-0.5" />
            in the USA.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              All systems operational
            </span>
            <span>·</span>
            <span>HIPAA Conscious</span>
            <span>·</span>
            <span>SSL Secured</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
