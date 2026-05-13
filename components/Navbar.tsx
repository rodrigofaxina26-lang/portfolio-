"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
import { useApp } from "@/contexts/AppContext";
import type { Locale } from "@/lib/translations";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function Navbar() {
  const { t, theme, locale, toggleTheme, setLocale } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  const navLinks = [
    { label: t.nav.stack, href: "#stack" },
    { label: t.nav.projects, href: "#projetos" },
    { label: t.nav.goals, href: "#objetivos" },
    { label: t.nav.contact, href: "#contato" },
  ];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        {/* Backdrop */}
        <motion.div
          style={{ opacity: bgOpacity, backgroundColor: "var(--canvas1)" } as any}
          className="absolute inset-0 border-b border-border-subtle backdrop-blur-xl"
        />

        <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ scale: 1.04 }}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-overlay-2">
              <span className="text-xs font-bold gradient-text-brand">RF</span>
            </div>
            <span className="hidden text-sm font-medium text-text-secondary sm:block">
              Rodrigo Faxina
            </span>
          </motion.button>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="rounded-lg px-3 py-2 text-sm text-text-muted transition-colors hover:text-text-primary"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right controls */}
          <div className="hidden items-center gap-2 md:flex">
            {/* Language toggle */}
            <div className="flex items-center rounded-lg border border-border-subtle bg-overlay-1 p-0.5">
              {(["pt", "en"] as Locale[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLocale(l)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase transition-all ${
                    locale === l
                      ? "bg-overlay-3 text-text-primary"
                      : "text-text-subtle hover:text-text-muted"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-overlay-1 text-text-muted transition-all hover:border-border-default hover:text-text-primary"
              aria-label="Alternar tema"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* GitHub */}
            <a
              href="https://github.com/rodrigofaxina26-lang"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-border-subtle bg-overlay-1 px-3 py-1.5 text-sm text-text-muted transition-all hover:border-border-default hover:text-text-primary"
            >
              <GithubIcon size={14} />
              GitHub
            </a>
          </div>

          {/* Mobile button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-overlay-1 text-text-muted md:hidden"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: menuOpen ? 1 : 0, y: menuOpen ? 0 : -8 }}
        transition={{ duration: 0.2 }}
        className={`fixed inset-x-0 top-16 z-40 border-b border-border-subtle backdrop-blur-xl md:hidden ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{ backgroundColor: "var(--canvas1)" }}
      >
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="rounded-lg px-4 py-3 text-left text-sm text-text-muted hover:bg-overlay-2 hover:text-text-primary"
              >
                {link.label}
              </button>
            ))}
            {/* Mobile controls */}
            <div className="mt-2 flex items-center gap-2 px-2">
              {/* Language */}
              <div className="flex items-center rounded-lg border border-border-subtle bg-overlay-1 p-0.5">
                {(["pt", "en"] as Locale[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLocale(l)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold uppercase transition-all ${
                      locale === l
                        ? "bg-overlay-3 text-text-primary"
                        : "text-text-subtle hover:text-text-muted"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              {/* Theme */}
              <button
                onClick={toggleTheme}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-overlay-1 text-text-muted"
              >
                {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
              </button>
            </div>
            <a
              href="https://github.com/rodrigofaxina26-lang"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex items-center gap-2 rounded-lg border border-border-subtle bg-overlay-1 px-4 py-3 text-sm text-text-muted"
            >
              <GithubIcon size={14} />
              GitHub
            </a>
          </div>
        </div>
      </motion.div>
    </>
  );
}
