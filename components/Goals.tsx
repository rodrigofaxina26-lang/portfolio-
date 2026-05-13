"use client";

import { motion } from "framer-motion";
import { useApp } from "@/contexts/AppContext";

export default function Goals() {
  const { t } = useApp();

  return (
    <section id="objetivos" className="section-padding relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">
            {t.goals.section_label}
          </p>
          <h2 className="mb-3 text-3xl font-bold text-text-primary sm:text-4xl">
            {t.goals.title}
          </h2>
          <p className="mx-auto max-w-xl text-[15px] text-text-muted">{t.goals.desc}</p>
        </motion.div>

        {/* Goals grid */}
        <div className="mb-12 grid gap-4 sm:grid-cols-2">
          {t.goals.items.map((goal, i) => (
            <motion.div
              key={goal.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-xl border border-border-subtle bg-overlay-1 p-6 transition-all hover:border-border-default hover:bg-overlay-2"
            >
              <div className="mb-4 flex items-start justify-between">
                <span className="text-3xl font-black text-text-xsubtle">{goal.number}</span>
                <span className="rounded-full border border-border-subtle px-3 py-1 text-[10px] font-medium text-text-subtle">
                  {goal.timeline}
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold text-text-primary">{goal.title}</h3>
              <p className="text-sm leading-relaxed text-text-muted">{goal.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
