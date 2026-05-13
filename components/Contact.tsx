"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail, MessageSquare, Download, ArrowUpRight, Copy, Check } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { useState } from "react";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const EMAIL = "rodrigofaxina26@gmail.com";

export default function Contact() {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const linkContacts = [
    {
      icon: GithubIcon,
      label: "GitHub",
      value: "github.com/rodrigofaxina26-lang",
      href: "https://github.com/rodrigofaxina26-lang",
      desc: t.contact.github_desc,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/rodrigo-faxina",
      href: "https://www.linkedin.com/in/rodrigo-faxina-581526176/",
      desc: t.contact.linkedin_desc,
    },
    {
      icon: MessageSquare,
      label: "WhatsApp",
      value: "(19) 98442-5316",
      href: "https://wa.me/5519984425316",
      desc: t.contact.whatsapp_desc,
    },
  ];

  return (
    <section id="contato" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-20" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">
            {t.contact.section_label}
          </p>
          <h2 className="mb-3 text-3xl font-bold text-text-primary sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mx-auto max-w-md text-[15px] text-text-muted">{t.contact.desc}</p>
        </motion.div>

        {/* Link cards */}
        <div className="mb-4 grid gap-3 sm:grid-cols-3">
          {linkContacts.map((contact, i) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="group flex items-center gap-4 rounded-xl border border-border-subtle bg-overlay-1 p-5 transition-all hover:border-border-default hover:bg-overlay-2"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-overlay-2 text-text-muted">
                <contact.icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text-secondary">{contact.label}</p>
                <p className="truncate text-xs text-text-subtle">{contact.value}</p>
                <p className="text-xs text-text-xsubtle">{contact.desc}</p>
              </div>
              <ArrowUpRight size={14} className="shrink-0 text-text-subtle opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.a>
          ))}
        </div>

        {/* Email copy card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8"
        >
          <button
            onClick={handleCopyEmail}
            className="group flex w-full items-center gap-4 rounded-xl border border-border-subtle bg-overlay-1 p-5 text-left transition-all hover:border-border-default hover:bg-overlay-2"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-overlay-2 text-text-muted">
              <Mail size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-text-secondary">E-mail</p>
              <p className="truncate text-xs text-text-subtle">{EMAIL}</p>
              <p className="text-xs text-text-xsubtle">{t.contact.email_desc}</p>
            </div>
            <motion.div
              key={copied ? "check" : "copy"}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                copied
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  : "border-border-subtle bg-overlay-2 text-text-subtle group-hover:border-border-default group-hover:text-text-secondary"
              }`}
            >
              {copied ? (
                <><Check size={12} /> Copiado!</>
              ) : (
                <><Copy size={12} /> Copiar</>
              )}
            </motion.div>
          </button>
        </motion.div>

        {/* CV Download */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-border-subtle bg-overlay-1 p-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-border-subtle bg-overlay-2">
            <Download size={20} className="text-text-secondary" />
          </div>
          <h3 className="mb-2 text-base font-bold text-text-primary">{t.contact.cv_title}</h3>
          <p className="mb-6 text-sm text-text-muted">{t.contact.cv_desc}</p>
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="/Curriculo%20Rodrigo%20Faxina%202026.pdf"
            download
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-500"
          >
            <Download size={14} />
            {t.contact.cv_btn}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
