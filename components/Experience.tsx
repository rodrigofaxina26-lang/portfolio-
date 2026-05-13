"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  CheckCircle,
  Cpu,
  Database,
  TrendingUp,
  Zap,
  Target,
  Shield,
  Ruler,
  Globe,
  Star,
} from "lucide-react";

const differentials = [
  {
    icon: Brain,
    title: "Análise de Causa Raiz",
    description:
      "Aplicação de MASP, Ishikawa e 5W2H para identificação e eliminação definitiva de causas raiz em não conformidades.",
    color: "text-accent-blue",
    glow: "shadow-[0_0_20px_rgba(59,130,246,0.15)]",
    border: "border-accent-blue/15",
    bg: "bg-accent-blue/5",
  },
  {
    icon: TrendingUp,
    title: "Melhoria Contínua",
    description:
      "Integrante de equipes multifuncionais de melhoria contínua com PDCA/MASP, conduzindo análises e reduzindo custos operacionais.",
    color: "text-emerald-400",
    glow: "shadow-[0_0_20px_rgba(52,211,153,0.15)]",
    border: "border-emerald-400/15",
    bg: "bg-emerald-400/5",
  },
  {
    icon: Zap,
    title: "Automação com Python",
    description:
      "Desenvolvimento de sistemas internos que automatizaram rotinas, reduziram tempo de análise de falhas e melhoraram rastreabilidade.",
    color: "text-yellow-400",
    glow: "shadow-[0_0_20px_rgba(250,204,21,0.15)]",
    border: "border-yellow-400/15",
    bg: "bg-yellow-400/5",
  },
  {
    icon: Shield,
    title: "Auditor Interno SGI",
    description:
      "Certificado como Auditor Interno para ISO 9001, ISO 14001 e ISO 45001, garantindo conformidade e rastreabilidade dos processos.",
    color: "text-accent-purple",
    glow: "shadow-[0_0_20px_rgba(139,92,246,0.15)]",
    border: "border-accent-purple/15",
    bg: "bg-accent-purple/5",
  },
  {
    icon: Ruler,
    title: "Metrologia Industrial",
    description:
      "Controle dimensional com instrumentos convencionais e máquina tridimensional CMM Hexagon. CEP e análise de sistemas de medição (MSA).",
    color: "text-accent-teal",
    glow: "shadow-[0_0_20px_rgba(20,184,166,0.15)]",
    border: "border-accent-teal/15",
    bg: "bg-accent-teal/5",
  },
  {
    icon: BarChart3,
    title: "Indicadores de Qualidade",
    description:
      "Acompanhamento e apresentação de KPIs de qualidade para lideranças, com uso de Power BI e Python para visualização.",
    color: "text-orange-400",
    glow: "shadow-[0_0_20px_rgba(251,146,60,0.15)]",
    border: "border-orange-400/15",
    bg: "bg-orange-400/5",
  },
  {
    icon: Cpu,
    title: "APQP / FMEA / PPAP",
    description:
      "Aplicação de ferramentas do ciclo avançado de qualidade no setor automotivo, em conformidade com IATF 16949.",
    color: "text-rose-400",
    glow: "shadow-[0_0_20px_rgba(251,113,133,0.15)]",
    border: "border-rose-400/15",
    bg: "bg-rose-400/5",
  },
  {
    icon: Globe,
    title: "Lean Six Sigma YB",
    description:
      "Yellow Belt certificado pela FM2S. Aplicação de DMAIC, análise de dados e eliminação de desperdícios nos processos produtivos.",
    color: "text-sky-400",
    glow: "shadow-[0_0_20px_rgba(56,189,248,0.15)]",
    border: "border-sky-400/15",
    bg: "bg-sky-400/5",
  },
];

const softSkills = [
  "Cultura de zero defeito",
  "Trabalho em equipe multifuncional",
  "Comunicação técnica clara",
  "Proatividade e autonomia",
  "Atenção a detalhes críticos",
  "Aprendizado contínuo",
  "Orientação a resultados",
  "Inglês intermediário (B2)",
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Experience() {
  return (
    <section id="experiencia" className="section-padding relative overflow-hidden">
      <div className="absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-accent-blue/5 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-xs font-medium text-emerald-400">
            <Star size={11} />
            Diferenciais
          </span>
          <h2 className="mb-3 text-3xl font-bold text-text-primary sm:text-4xl">
            Competências & Diferenciais
          </h2>
          <p className="mx-auto max-w-xl text-text-secondary">
            Combinação única de formação técnica em qualidade industrial com
            desenvolvimento de software e automação de processos.
          </p>
        </motion.div>

        {/* Differentials grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {differentials.map((d) => (
            <motion.div
              key={d.title}
              variants={itemAnim}
              whileHover={{ scale: 1.03, y: -3 }}
              className={`group relative rounded-xl border ${d.border} ${d.bg} p-5 transition-all hover:${d.glow}`}
            >
              <div className={`mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border ${d.border} bg-background/60`}>
                <d.icon size={16} className={d.color} />
              </div>
              <h3 className="mb-1.5 text-sm font-bold text-text-primary">{d.title}</h3>
              <p className="text-xs leading-relaxed text-text-muted">{d.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Soft skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-border-subtle bg-surface-2/40 p-6 backdrop-blur-sm sm:p-8"
        >
          <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-text-primary">
            <CheckCircle size={16} className="text-accent-blue" />
            Competências Comportamentais
          </h3>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-full border border-border-subtle bg-surface-3 px-4 py-1.5 text-sm text-text-secondary"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
