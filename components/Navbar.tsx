"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Certifications", href: "#certifications" },
  { label: "KarmaCoins", href: "#karmacoins" },
  { label: "Store", href: "#store" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm font-display">RC</span>
          </div>
          <span className="font-bold text-lg font-display text-gray-900 dark:text-white">
            RecoveryCircle
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3.5 py-2 text-sm font-medium text-gray-600 dark:text-slate-400
                         hover:text-gray-900 dark:hover:text-white
                         hover:bg-gray-50 dark:hover:bg-slate-800/60
                         rounded-lg transition-colors duration-150"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle />
          <a href="https://recoverycircleapp.vercel.app/login" className="btn-outline text-sm py-2 px-4">Sign In</a>
          <a href="https://recoverycircleapp.vercel.app/login" className="btn-primary text-sm py-2 px-4">Get Started</a>
        </div>

        {/* Mobile */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="w-9 h-9 flex items-center justify-center rounded-lg
                       border border-gray-200 dark:border-slate-700
                       text-gray-600 dark:text-slate-400
                       hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="lg:hidden border-t border-gray-100 dark:border-slate-800
                        bg-white dark:bg-slate-950 px-6 py-4">
          <div className="flex flex-col gap-1 mb-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-slate-300
                           hover:text-gray-900 dark:hover:text-white
                           hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2 pt-3 border-t border-gray-100 dark:border-slate-800">
            <a href="https://recoverycircleapp.vercel.app/login" className="btn-outline w-full justify-center">Sign In</a>
            <a href="https://recoverycircleapp.vercel.app/login" className="btn-primary w-full justify-center">Get Started</a>
          </div>
        </div>
      )}
    </nav>
  );
}
