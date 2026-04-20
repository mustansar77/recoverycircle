"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  Clock,
  CheckCircle,
} from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-25" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-tag justify-center mx-auto">
            <MessageSquare size={14} /> Contact Us
          </div>
          <h2 className="text-4xl xl:text-5xl font-black font-display leading-tight mb-5">
            We&apos;re here to{" "}
            <span className="gradient-text">support you</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Questions about memberships, certifications, or just want to say
            hello? Our team is ready to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                icon: Mail,
                label: "Email Us",
                value: "support@recoverycircle.com",
                sub: "We respond within 24 hours",
                color: "text-indigo-400",
                bg: "bg-indigo-500/10 border-indigo-500/20",
              },
              {
                icon: Phone,
                label: "Call Us",
                value: "+1 (800) 555-RCIR",
                sub: "Mon–Fri, 9am–6pm ET",
                color: "text-teal-400",
                bg: "bg-teal-500/10 border-teal-500/20",
              },
              {
                icon: MapPin,
                label: "Headquarters",
                value: "New York, NY 10001",
                sub: "United States of America",
                color: "text-rose-400",
                bg: "bg-rose-500/10 border-rose-500/20",
              },
              {
                icon: Clock,
                label: "Support Hours",
                value: "24/7 Community Access",
                sub: "Live support Mon–Fri",
                color: "text-amber-400",
                bg: "bg-amber-500/10 border-amber-500/20",
              },
            ].map(({ icon: Icon, label, value, sub, color, bg }) => (
              <div
                key={label}
                className="glass glass-hover rounded-2xl p-5 border border-white/5 flex items-start gap-4"
              >
                <div
                  className={`w-11 h-11 rounded-xl ${bg} border flex items-center justify-center shrink-0`}
                >
                  <Icon size={19} className={color} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
                    {label}
                  </div>
                  <div className="text-sm font-semibold text-white">{value}</div>
                  <div className="text-xs text-slate-500">{sub}</div>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="glass rounded-2xl p-5 border border-white/5">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Follow Us
              </div>
              <div className="flex gap-3">
                {[
                  { label: "Twitter/X", icon: "𝕏" },
                  { label: "Instagram", icon: "📸" },
                  { label: "Facebook", icon: "👥" },
                  { label: "LinkedIn", icon: "💼" },
                ].map(({ label, icon }) => (
                  <button
                    key={label}
                    title={label}
                    className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-base hover:border-indigo-500/30 hover:bg-indigo-500/10 transition-all"
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="glass rounded-3xl p-10 border border-white/5 text-center h-full flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={36} className="text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold font-display text-white mb-3">
                  Message Sent!
                </h3>
                <p className="text-slate-400 max-w-sm">
                  Thank you for reaching out. Our team will get back to you
                  within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-6 btn-outline px-8 py-2.5"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass rounded-3xl p-8 border border-white/5 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@email.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Subject
                  </label>
                  <select
                    value={form.subject}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, subject: e.target.value }))
                    }
                    className="input-field"
                    required
                  >
                    <option value="" disabled>
                      Select a topic
                    </option>
                    <option value="membership">Membership & Plans</option>
                    <option value="meetings">Virtual Meetings</option>
                    <option value="certification">Certifications</option>
                    <option value="karmacoins">KarmaCoins</option>
                    <option value="store">Store & Orders</option>
                    <option value="technical">Technical Support</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us how we can help..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    className="input-field resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center py-3.5 disabled:opacity-60"
                >
                  {loading ? (
                    <span className="relative z-10 flex items-center gap-2">
                      <svg
                        className="animate-spin w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeDasharray="32"
                          strokeDashoffset="8"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <>
                      <Send size={16} className="relative z-10" />
                      <span className="relative z-10">Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
