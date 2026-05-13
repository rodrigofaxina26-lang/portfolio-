"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail, ArrowUp } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const socials = [
  { icon: GithubIcon, href: "https://github.com/rodrigofaxina26-lang", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/rodrigo-faxina-581526176/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:rodrigofaxina26@gmail.com", label: "Email" },
];

export default function Footer() {
  const { t } = useApp();

  const navLinks = [
    { label: t.nav.stack, href: "#stack" },
    { label: t.nav.projects, href: "#projetos" },
    { label: t.nav.goals, href: "#objetivos" },
    { label: t.nav.contact, href: "#contato" },
  ];

  return (
    <footer className="relative border-t border-border-subtle">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-overlay-2">
                <span className="text-xs font-bold gradient-text-brand">RF</span>
              </div>
              <span className="text-sm font-semibold text-text-secondary">Rodrigo Faxina</span>
            </div>
            <p className="text-xs leading-relaxed text-text-subtle">{t.footer.tagline}</p>
          </div>

          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-text-subtle">
              {t.footer.nav_label}
            </p>
            <div className="space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() =>
                    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="block text-sm text-text-subtle transition-colors hover:text-text-secondary"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-text-subtle">
              {t.footer.contact_label}
            </p>
            <div className="flex gap-2">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.08 }}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-overlay-1 text-text-subtle transition-all hover:border-border-default hover:text-text-secondary"
                >
                  <social.icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border-subtle pt-6 sm:flex-row">
          <p className="text-xs text-text-xsubtle">
            © {new Date().getFullYear()} Rodrigo Faxina. {t.footer.rights}
          </p>
          <p className="text-xs text-text-xsubtle">Next.js · Tailwind CSS · Framer Motion</p>
        </div>
      </div>

      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface text-text-subtle backdrop-blur-sm transition-all hover:border-border-default hover:text-text-secondary"
        aria-label="Voltar ao topo"
      >
        <ArrowUp size={16} />
      </motion.button>
    </footer>
  );
}
