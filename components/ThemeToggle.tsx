"use client";

import { Sun, Moon } from "lucide-react";
import { useThemeCtx } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggle } = useThemeCtx();

  return (
    <button
      onClick={toggle}
      className="w-9 h-9 flex items-center justify-center rounded-lg
                 border border-gray-200 dark:border-slate-700
                 bg-white dark:bg-slate-900
                 text-gray-600 dark:text-slate-400
                 hover:text-indigo-600 dark:hover:text-indigo-400
                 hover:border-indigo-300 dark:hover:border-indigo-600
                 transition-colors duration-150"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
