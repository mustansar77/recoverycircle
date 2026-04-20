import Link from "next/link";
import { Heart } from "lucide-react";

const links = {
  Platform: [
    { label: "Virtual Meetings", href: "#meetings" },
    { label: "Certifications", href: "#certifications" },
    { label: "KarmaCoins", href: "#karmacoins" },
    { label: "Recovery Store", href: "#store" },
  ],
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Our Mission", href: "#about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
  ],
  Support: [
    { label: "Help Center", href: "/help" },
    { label: "Contact Us", href: "#contact" },
    { label: "Community Guidelines", href: "/guidelines" },
    { label: "Accessibility", href: "/accessibility" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "HIPAA Notice", href: "/hipaa" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main */}
        <div className="py-14 grid lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm font-display">RC</span>
              </div>
              <span className="font-bold text-lg font-display text-gray-900 dark:text-white">RecoveryCircle</span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed mb-5 max-w-xs">
              America&apos;s premier virtual recovery community. Healing together, one meeting at a time since 2014.
            </p>
            {/* Crisis box */}
            <div className="rounded-lg border border-rose-200 dark:border-rose-900/60
                            bg-rose-50 dark:bg-rose-950/20 p-3">
              <div className="text-xs font-bold text-rose-600 dark:text-rose-400 mb-0.5">Crisis Support</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">988 Suicide & Crisis Lifeline</div>
              <div className="text-xs text-gray-500 dark:text-slate-400">Call or text <strong>988</strong> — 24/7</div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <div className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest mb-4">{cat}</div>
              <ul className="space-y-2.5">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href}
                      className="text-sm text-gray-500 dark:text-slate-500
                                 hover:text-gray-900 dark:hover:text-white transition-colors duration-150">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="py-6 border-t border-gray-100 dark:border-slate-800
                        flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">Join our newsletter</div>
            <div className="text-xs text-gray-400 dark:text-slate-500">Recovery tips, community news, and updates.</div>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <input type="email" placeholder="your@email.com" className="input-field sm:w-60 text-sm py-2" />
            <button className="btn-primary text-sm py-2 px-4 whitespace-nowrap">Subscribe</button>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-5 border-t border-gray-100 dark:border-slate-800
                        flex flex-col sm:flex-row items-center justify-between gap-3
                        text-xs text-gray-400 dark:text-slate-600">
          <div className="flex items-center gap-1">
            © {new Date().getFullYear()} RecoveryCircle, Inc. Made with
            <Heart size={11} className="text-rose-400 fill-rose-400 mx-0.5" />
            in the USA.
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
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
