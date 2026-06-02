"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { TOOLS } from "@/lib/types";
import { Moon, Sun, FileText, Menu, X } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  function toggleDark() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <header className="sticky top-0 z-50 glass border-b border-surface-200 dark:border-surface-800">
      <div className="adsense-banner" style={{ minHeight: 0, height: 0, overflow: "hidden" }} id="adsense-top" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <FileText size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Curriculum<span className="text-brand-600">IA</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {TOOLS.map((tool) => (
              <Link
                key={tool.id}
                href={tool.slug}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  pathname === tool.slug
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                    : "text-slate-500 hover:text-slate-700 hover:bg-surface-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-surface-800"
                }`}
              >
                <span className="mr-1 text-[11px] font-black">{tool.icon}</span>
                {tool.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleDark}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-700 hover:bg-surface-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-surface-800 transition-all"
              aria-label="Cambiar modo oscuro"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="grid grid-cols-2 gap-1.5 pt-2">
              {TOOLS.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.slug}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    pathname === tool.slug
                      ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                      : "text-slate-600 hover:bg-surface-100 dark:text-slate-400 dark:hover:bg-surface-800"
                  }`}
                >
                  <span className="text-[11px] font-black">{tool.icon}</span>
                  {tool.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
