"use client";

import { motion } from "framer-motion";
import { Mail, ChevronRight, MapPin, Download } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const techKeys = ["Python", "Flask", "SQLite", "JavaScript", "Power BI", "Lean Six Sigma"];

export default function Hero() {
  const { t } = useApp();

  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 dot-grid opacity-50" />

      {/* Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-accent-blue/8 blur-[130px]"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 50, 0], scale: [1, 0.9, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -right-40 bottom-20 h-[500px] w-[500px] rounded-full bg-accent-purple/8 blur-[130px]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="order-2 lg:order-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-6 inline-flex"
            >
              <span className="flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/8 px-3 py-1.5 text-xs text-blue-400">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                {t.hero.badge}
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mb-3 text-5xl font-bold tracking-tight sm:text-6xl xl:text-7xl"
            >
              <span className="text-text-primary">Rodrigo </span>
              <span className="gradient-text">Faxina</span>
            </motion.h1>

            {/* Role */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mb-2 text-lg font-medium text-text-secondary sm:text-xl"
            >
              {t.hero.role}
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mb-6 flex items-center gap-1.5 text-sm text-text-subtle"
            >
              <MapPin size={13} />
              {t.hero.location}
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mb-8 max-w-lg text-[15px] leading-relaxed text-text-muted"
            >
              {t.hero.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="mb-10 flex flex-wrap gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleScroll("#projetos")}
                className="group flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-500"
              >
                {t.hero.cta_projects}
                <ChevronRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleScroll("#contato")}
                className="flex items-center gap-2 rounded-xl border border-border-default bg-overlay-2 px-5 py-2.5 text-sm font-medium text-text-secondary transition-all hover:border-border-strong hover:text-text-primary"
              >
                <Mail size={14} />
                {t.hero.cta_contact}
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="/Curriculo%20Rodrigo%20Faxina%202026.pdf"
                download
                className="flex items-center gap-2 rounded-xl border border-border-subtle bg-overlay-1 px-5 py-2.5 text-sm font-medium text-text-muted transition-all hover:border-border-default hover:text-text-secondary"
              >
                <Download size={14} />
                {t.hero.cta_cv}
              </motion.a>
            </motion.div>

            {/* Tech row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
            >
              <p className="mb-2 text-xs text-text-subtle">{t.hero.skills_label}</p>
              <div className="flex flex-wrap gap-2">
                {techKeys.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 + i * 0.06 }}
                    className="rounded-md border border-border-subtle bg-overlay-1 px-2.5 py-1 text-xs text-text-subtle"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right — photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 2.1 }}
            className="order-1 flex justify-center lg:order-2 lg:justify-end"
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl border border-border-subtle" />
              <div className="absolute -inset-1 rounded-2xl border border-border-subtle" />

              <div className="relative h-64 w-64 overflow-hidden rounded-2xl border border-border-default bg-surface sm:h-80 sm:w-80 lg:h-96 lg:w-96">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile.jpg"
                  alt="Rodrigo Faxina"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "center 42%" }}
                />
              </div>

              {/* GitHub badge */}
              <motion.a
                href="https://github.com/rodrigofaxina26-lang"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="absolute -bottom-4 -right-4 flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-xs font-medium text-text-muted backdrop-blur-sm transition-all hover:border-border-default hover:text-text-secondary"
              >
                <GithubIcon size={13} />
                github.com/rodrigofaxina26
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
