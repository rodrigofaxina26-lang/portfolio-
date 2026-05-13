"use client";

import { motion } from "framer-motion";
import { useApp } from "@/contexts/AppContext";

const categories = [
  {
    key: "Programação",
    keyEn: "Programming",
    techs: ["Python", "Flask", "SQLite", "JavaScript", "HTML / CSS"],
  },
  {
    key: "Dados & Analytics",
    keyEn: "Data & Analytics",
    techs: ["Power BI", "Excel Avançado", "SQL", "MS Project"],
  },
  {
    key: "Qualidade Industrial",
    keyEn: "Industrial Quality",
    techs: ["MASP / PDCA", "APQP / FMEA / PPAP", "CEP / MSA", "Lean Six Sigma", "5W2H / Ishikawa"],
  },
  {
    key: "Normas & Sistemas",
    keyEn: "Standards & Systems",
    techs: ["ISO 9001", "IATF 16949", "ISO 14001 / 45001", "Azure DevOps", "Git / GitHub"],
  },
  {
    key: "Metrologia",
    keyEn: "Metrology",
    techs: ["CMM Hexagon", "Controle Dimensional", "Instrumentos Convencionais"],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function Stack() {
  const { t, locale } = useApp();

  return (
    <section id="stack" className="section-padding relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">
            {t.stack.section_label}
          </p>
          <h2 className="mb-3 text-3xl font-bold text-text-primary sm:text-4xl">
            {t.stack.title}
          </h2>
          <p className="text-text-muted">{t.stack.desc}</p>
        </motion.div>

        <div className="space-y-10">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
            >
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-blue-500/70">
                {locale === "en" ? cat.keyEn : cat.key}
              </p>
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {cat.techs.map((tech) => (
                  <motion.div
                    key={tech}
                    variants={itemAnim}
                    whileHover={{ scale: 1.04, y: -1 }}
                    className="rounded-lg border border-border-subtle bg-overlay-1 px-4 py-2 text-sm font-medium text-text-secondary transition-all hover:border-border-default hover:text-text-primary cursor-default"
                  >
                    {tech}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
