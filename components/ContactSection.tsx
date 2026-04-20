"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const info = [
  { icon: Mail, label: "Email", value: "support@recoverycircle.com", sub: "Responds within 24 hours" },
  { icon: Phone, label: "Phone", value: "+1 (800) 555-RCIR", sub: "Mon–Fri, 9am–6pm ET" },
  { icon: MapPin, label: "HQ", value: "New York, NY 10001", sub: "United States" },
  { icon: Clock, label: "Support", value: "24/7 Community Access", sub: "Live support Mon–Fri" },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSent(true);
    setLoading(false);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="section-label">Contact Us</span>
          <h2 className="section-heading mb-4">We&apos;re here to support you</h2>
          <p className="section-sub">Questions about memberships, certifications, or anything else? Our team is ready to help.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            {info.map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="card rounded-xl p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/50
                                border border-indigo-100 dark:border-indigo-900
                                flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wide">{label}</div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">{value}</div>
                  <div className="text-xs text-gray-400 dark:text-slate-500">{sub}</div>
                </div>
              </div>
            ))}

            {/* Crisis line */}
            <div className="rounded-xl border border-rose-200 dark:border-rose-900
                            bg-rose-50 dark:bg-rose-950/20 p-4">
              <div className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-1">Crisis Support</div>
              <div className="text-sm font-bold text-gray-900 dark:text-white">988 Suicide & Crisis Lifeline</div>
              <div className="text-xs text-gray-500 dark:text-slate-400">
                Call or text <span className="font-bold text-gray-900 dark:text-white">988</span> — Available 24/7
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="card rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50
                                border border-emerald-100 dark:border-emerald-900
                                flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={28} className="text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400 mb-5">
                  Thank you for reaching out. We&apos;ll reply within 24 hours.
                </p>
                <button onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="btn-outline">Send Another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="card rounded-2xl p-7 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">Full Name</label>
                    <input type="text" required placeholder="John Doe"
                      value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">Email</label>
                    <input type="email" required placeholder="john@email.com"
                      value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">Subject</label>
                  <select required value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    className="input-field">
                    <option value="" disabled>Select a topic</option>
                    <option>Membership & Plans</option>
                    <option>Virtual Meetings</option>
                    <option>Certifications</option>
                    <option>KarmaCoins</option>
                    <option>Store & Orders</option>
                    <option>Technical Support</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">Message</label>
                  <textarea required rows={5} placeholder="How can we help you?"
                    value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="input-field resize-none" />
                </div>
                <button type="submit" disabled={loading}
                  className="btn-primary w-full justify-center py-3 disabled:opacity-60">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="8" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <><Send size={15} /> Send Message</>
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
