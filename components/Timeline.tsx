"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Calendar, Award } from "lucide-react";

interface TimelineEntry {
  type: "education" | "work" | "cert";
  title: string;
  org: string;
  period: string;
  description: string;
  tags?: string[];
  current?: boolean;
}

const entries: TimelineEntry[] = [
  {
    type: "work",
    title: "Analista de Qualidade Jr.",
    org: "Pro Metal Industrial LTDA — Limeira/SP",
    period: "Fev/2025 — Presente",
    description:
      "Gestão de não conformidades e refugo com MASP/PDCA. Elaboração de instruções de retrabalho e disposição técnica de materiais. Acompanhamento de KPIs e apresentação de resultados. Desenvolvimento de soluções Python para automação de rotinas, rastreabilidade e análise de dados da qualidade.",
    tags: ["MASP/PDCA", "Python", "KPIs", "IATF 16949", "Não Conformidades"],
    current: true,
  },
  {
    type: "education",
    title: "Bacharelado em Engenharia de Produção",
    org: "UNINTER – Centro Universitário Internacional",
    period: "2023 — Previsão Set/2028",
    description:
      "Formação em gestão de processos industriais, otimização de sistemas produtivos, estatística aplicada, lean manufacturing e gestão da qualidade integrada.",
    tags: ["Lean", "Gestão de Processos", "Otimização", "Estatística"],
    current: true,
  },
  {
    type: "work",
    title: "Inspetor de Qualidade",
    org: "Pro Metal Industrial LTDA — Limeira/SP",
    period: "Abr/2022 — Fev/2025",
    description:
      "Liberação de produtos com controle dimensional e visual, utilizando instrumentos convencionais e máquina tridimensional Hexagon CMM. Implementação e análise de CEP e auditorias internas. Integrante da equipe multifuncional de Melhoria Contínua. Treinamento de operadores em ferramentas da qualidade (5W2H, Ishikawa, PDCA).",
    tags: ["CEP", "CMM Hexagon", "Melhoria Contínua", "Auditoria Interna", "5W2H"],
  },
  {
    type: "education",
    title: "Tecnólogo em Gestão da Qualidade",
    org: "UNINTER – Centro Universitário Internacional",
    period: "Concluído — Dez/2024",
    description:
      "Ferramentas de qualidade, normas ISO, gestão de processos, metrologia, PDCA, CEP e análise estatística aplicada à produção industrial.",
    tags: ["ISO 9001", "PDCA", "Metrologia", "CEP", "Qualidade"],
  },
  {
    type: "work",
    title: "Operador de Máquinas",
    org: "Pro Metal Industrial LTDA — Limeira/SP",
    period: "Out/2020 — Abr/2022",
    description:
      "Operação e setup de máquinas CNC e robô ABB, com monitoramento de OEE e adesão ao programa 5S+1. Execução de manutenções e melhorias em dispositivos e máquinas.",
    tags: ["CNC", "Robô ABB", "OEE", "5S", "TPM"],
  },
  {
    type: "education",
    title: "Técnico em Mecânica",
    org: "COTIL – Colégio Técnico da UNICAMP",
    period: "Concluído — Dez/2021",
    description:
      "Formação técnica em mecânica industrial com foco em usinagem, processos de fabricação, metrologia e automação industrial.",
    tags: ["Usinagem", "Metrologia", "Automação"],
  },
  {
    type: "work",
    title: "Operador de Máquinas",
    org: "Stampline Metais Estampados — Limeira/SP",
    period: "Abr/2019 — Abr/2020",
    description:
      "Atuação na linha produtiva MSB (Hyundai), operando prensas pneumáticas e hidráulicas, realizando setups e manutenções autônomas conforme normas de segurança e práticas 5S.",
    tags: ["Prensas", "Hyundai MSB", "5S", "Manutenção Autônoma"],
  },
  {
    type: "education",
    title: "Técnico em Fabricação Mecânica",
    org: "SENAI \"Luiz Varga\"",
    period: "Concluído — Dez/2018",
    description:
      "Fundamentos de fabricação mecânica, processos de usinagem, desenho técnico, metrologia e controle de qualidade aplicado à produção.",
    tags: ["Fabricação", "Usinagem", "Desenho Técnico"],
  },
];

const certifications = [
  "Lean Seis Sigma Yellow Belt — FM2S",
  "Auditor Interno SGI — ISO 9001/14001/45001 (Udemy)",
  "Ferramentas da Qualidade — APQP, FMEA, MSA, CEP e PPAP (Udemy)",
  "Ferramenta MASP e PDCA — Pro Metal (2025)",
  "Certificação em Gestão de Projetos — Veduca",
  "Metodologia TPM — BOSCH Campinas (2021)",
  "Metodologia 5S — Stampline Metais Estampados (2019)",
];

export default function Timeline() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 line-grid opacity-30" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-blue/20 bg-accent-blue/5 px-3 py-1 text-xs font-medium text-accent-blue">
            <Calendar size={11} />
            Trajetória
          </span>
          <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
            Formação & Experiência
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Timeline — 2/3 width */}
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent-blue/40 via-border-subtle to-transparent sm:left-6" />
              <div className="space-y-6">
                {entries.map((entry, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.07 }}
                    className="relative flex gap-5 sm:gap-7"
                  >
                    {/* Dot */}
                    <div className="relative z-10 flex-shrink-0">
                      <div
                        className={`flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 sm:rounded-xl sm:border ${
                          entry.current
                            ? "border-accent-blue bg-accent-blue/10"
                            : "border-border-subtle bg-surface-2"
                        }`}
                      >
                        {entry.type === "education" ? (
                          <GraduationCap size={14} className={entry.current ? "text-accent-blue" : "text-text-muted"} />
                        ) : (
                          <Briefcase size={14} className={entry.current ? "text-accent-blue" : "text-text-muted"} />
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div
                      className={`flex-1 rounded-xl border p-4 transition-all ${
                        entry.current
                          ? "border-accent-blue/15 bg-accent-blue/5"
                          : "border-border-subtle bg-surface-2/40"
                      }`}
                    >
                      <div className="mb-1.5 flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-text-primary">{entry.title}</h3>
                            {entry.current && (
                              <span className="rounded-full border border-accent-blue/30 bg-accent-blue/10 px-2 py-0.5 text-[10px] font-medium text-accent-blue">
                                Atual
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-text-muted">{entry.org}</p>
                        </div>
                        <span className="flex shrink-0 items-center gap-1 text-xs text-text-muted">
                          <Calendar size={10} />
                          {entry.period}
                        </span>
                      </div>
                      <p className="mb-2.5 text-xs leading-relaxed text-text-secondary">{entry.description}</p>
                      {entry.tags && (
                        <div className="flex flex-wrap gap-1">
                          {entry.tags.map((tag) => (
                            <span key={tag} className="rounded border border-border-subtle bg-surface-3 px-1.5 py-0.5 text-[10px] text-text-muted">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications — 1/3 width */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24 rounded-2xl border border-border-subtle bg-surface-2/40 p-5 backdrop-blur-sm">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-text-primary">
                <Award size={15} className="text-accent-purple" />
                Cursos & Certificações
              </h3>
              <div className="space-y-2.5">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-2.5 rounded-lg border border-accent-purple/10 bg-accent-purple/5 p-2.5"
                  >
                    <Award size={11} className="mt-0.5 shrink-0 text-accent-purple" />
                    <p className="text-[11px] leading-snug text-text-secondary">{cert}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
