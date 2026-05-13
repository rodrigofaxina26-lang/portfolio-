"use client";

import { motion } from "framer-motion";
import { useApp } from "@/contexts/AppContext";

const certsPt = [
  "Lean Six Sigma Yellow Belt · FM2S",
  "Auditor Interno SGI · ISO 9001 / 14001 / 45001",
  "APQP · FMEA · MSA · CEP · PPAP",
  "Gestão de Projetos · PMBok",
  "Metodologia TPM · BOSCH",
];

const certsEn = [
  "Lean Six Sigma Yellow Belt · FM2S",
  "Internal SGI Auditor · ISO 9001 / 14001 / 45001",
  "APQP · FMEA · MSA · SPC · PPAP",
  "Project Management · PMBok",
  "TPM Methodology · BOSCH",
];

const summaryPt =
  "Analista de Qualidade na Pro Metal Industrial (Limeira – SP), atuando na indústria metalúrgica automotiva há mais de 5 anos. Além da rotina de qualidade — inspeção dimensional, gestão de não conformidades e auditorias — desenvolvo soluções em Python que automatizam processos e entregam visibilidade de dados para as equipes de produção e gestão. Certificado Lean Six Sigma Yellow Belt e Auditor Interno SGI.";

const summaryEn =
  "Quality Analyst at Pro Metal Industrial (Limeira – SP), working in the automotive metalworking industry for over 5 years. Beyond quality routines — dimensional inspection, non-conformance management and audits — I develop Python solutions that automate processes and deliver data visibility to production and management teams. Lean Six Sigma Yellow Belt and Internal SGI Auditor certified.";

export default function About() {
  const { locale } = useApp();
  const certs = locale === "en" ? certsEn : certsPt;
  const summary = locale === "en" ? summaryEn : summaryPt;
  const label = locale === "en" ? "About" : "Sobre";
  const certsLabel = locale === "en" ? "Certifications" : "Certificações";

  return (
    <section id="sobre" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 line-grid opacity-30" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">
            {label}
          </p>
          <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
            Rodrigo Faxina
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 rounded-2xl border border-border-subtle bg-overlay-1 p-6"
          >
            <p className="text-sm leading-relaxed text-text-secondary">{summary}</p>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 rounded-2xl border border-border-subtle bg-overlay-1 p-6"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-text-subtle">
              {certsLabel}
            </p>
            <div className="space-y-2">
              {certs.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-start gap-2.5 rounded-lg border border-blue-500/15 bg-blue-500/5 px-3 py-2"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                  <p className="text-xs text-text-secondary">{cert}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
