export type Locale = "pt" | "en";

export const translations = {
  pt: {
    nav: {
      stack: "Stack",
      projects: "Projetos",
      goals: "Objetivos",
      contact: "Contato",
    },
    hero: {
      badge: "Disponível para novas oportunidades",
      role: "Analista de Qualidade",
      location: "Limeira – SP · Indústria Automotiva",
      description:
        "Analista de Qualidade na Pro Metal Industrial com 5 anos na indústria metalúrgica automotiva. Desenvolvo sistemas internos em Python atualmente em uso na produção — dashboards de refugo, controle de falhas e rastreabilidade de lotes.",
      cta_projects: "Ver Projetos",
      cta_contact: "Contato",
      cta_cv: "Currículo",
      skills_label: "Principais competências",
    },
    stats: [
      { label: "Anos de experiência", desc: "indústria metalúrgica automotiva" },
      { label: "Projetos em produção", desc: "Python / Flask · uso real" },
      { label: "Certificações", desc: "Lean SS, ISO, Qualidade" },
      { label: "Formações técnicas", desc: "SENAI, UNICAMP, UNINTER" },
    ],
    stack: {
      section_label: "Competências",
      title: "Tecnologias & Ferramentas",
      desc: "Programação, ferramentas de análise, qualidade e metrologia industrial",
    },
    projects: {
      section_label: "Portfólio",
      title: "Projetos em Destaque",
      desc: "Sistemas desenvolvidos com Python para resolver problemas reais de qualidade, rastreabilidade e análise de dados na indústria automotiva.",
      col_problem: "Problema",
      col_features: "Funcionalidades",
      col_results: "Resultados",
      more_features: "funcionalidades",
      btn_view: "Ver projeto",
      btn_code: "Ver código",
      github_cta: "Ver todos os repositórios no GitHub",
      status: "Em produção",
    },
    goals: {
      section_label: "Objetivos",
      title: "Objetivos Profissionais",
      desc: "Construir uma carreira na interseção entre qualidade industrial, dados e desenvolvimento de software.",
      focus_title: "Foco atual de estudo e desenvolvimento",
      items: [
        {
          number: "01",
          title: "Engenheiro de Software",
          description:
            "Evoluir para desenvolvimento full-stack, criando sistemas web com Python/Flask no backend aplicados à indústria e processos de qualidade.",
          timeline: "Curto prazo",
        },
        {
          number: "02",
          title: "Especialista em Dados",
          description:
            "Aprofundar em engenharia de dados, Power BI avançado e machine learning aplicados a indicadores industriais e análise de qualidade.",
          timeline: "Médio prazo",
        },
        {
          number: "03",
          title: "Indústria 4.0",
          description:
            "Contribuir com a transformação digital industrial, integrando automação, dados e sistemas de qualidade em plataformas inteligentes.",
          timeline: "Longo prazo",
        },
        {
          number: "04",
          title: "Impacto Mensurável",
          description:
            "Toda solução desenvolvida precisa gerar resultado concreto: redução de custo, melhoria de rastreabilidade ou ganho real de eficiência.",
          timeline: "Sempre",
        },
      ],
      focus_items: [
        "Python avançado (OOP, APIs)",
        "Flask & SQLAlchemy",
        "JavaScript / HTML & CSS",
        "Power BI + DAX",
        "Banco de dados relacional",
        "Git e controle de versão",
        "Lean e Melhoria Contínua",
        "Engenharia de Produção",
        "Inglês técnico (B2)",
      ],
    },
    contact: {
      section_label: "Contato",
      title: "Entre em contato",
      desc: "Aberto a oportunidades de trabalho, colaborações e parcerias.",
      github_desc: "Repositórios e projetos",
      linkedin_desc: "Perfil profissional",
      email_desc: "Para oportunidades",
      whatsapp_desc: "Contato rápido",
      cv_title: "Baixar Currículo",
      cv_desc:
        "Versão completa com todas as informações profissionais e formação acadêmica.",
      cv_btn: "Download Currículo (PDF)",
    },
    footer: {
      tagline: "Desenvolvendo soluções com propósito.",
      nav_label: "Navegação",
      contact_label: "Contato",
      rights: "Todos os direitos reservados.",
    },
  },
  en: {
    nav: {
      stack: "Stack",
      projects: "Projects",
      goals: "Goals",
      contact: "Contact",
    },
    hero: {
      badge: "Available for new opportunities",
      role: "Quality Analyst",
      location: "Limeira – SP · Automotive Industry",
      description:
        "Quality Analyst at Pro Metal Industrial with 5 years in the automotive metalworking industry. I build internal Python systems currently in production — scrap dashboards, failure tracking and lot traceability.",
      cta_projects: "View Projects",
      cta_contact: "Contact",
      cta_cv: "Resume",
      skills_label: "Main skills",
    },
    stats: [
      { label: "Years of experience", desc: "automotive metalworking industry" },
      { label: "Projects in production", desc: "Python / Flask · real use" },
      { label: "Certifications", desc: "Lean SS, ISO, Quality" },
      { label: "Technical degrees", desc: "SENAI, UNICAMP, UNINTER" },
    ],
    stack: {
      section_label: "Skills",
      title: "Technologies & Tools",
      desc: "Programming, analytics tools, quality and industrial metrology",
    },
    projects: {
      section_label: "Portfolio",
      title: "Featured Projects",
      desc: "Systems built with Python to solve real quality, traceability and data analysis challenges in the automotive industry.",
      col_problem: "Problem",
      col_features: "Features",
      col_results: "Results",
      more_features: "more features",
      btn_view: "View project",
      btn_code: "View code",
      github_cta: "View all repositories on GitHub",
      status: "In production",
    },
    goals: {
      section_label: "Goals",
      title: "Professional Goals",
      desc: "Build a career at the intersection of industrial quality, data and software development.",
      focus_title: "Current study and development focus",
      items: [
        {
          number: "01",
          title: "Software Engineer",
          description:
            "Grow into full-stack development, building web systems with Python/Flask backend applied to industry and quality processes.",
          timeline: "Short term",
        },
        {
          number: "02",
          title: "Data Specialist",
          description:
            "Deepen expertise in data engineering, advanced Power BI and machine learning applied to industrial indicators and quality analysis.",
          timeline: "Mid term",
        },
        {
          number: "03",
          title: "Industry 4.0",
          description:
            "Contribute to industrial digital transformation, integrating automation, data and quality systems into intelligent platforms.",
          timeline: "Long term",
        },
        {
          number: "04",
          title: "Measurable Impact",
          description:
            "Every solution I build must generate concrete results: cost reduction, improved traceability or real efficiency gains.",
          timeline: "Always",
        },
      ],
      focus_items: [
        "Advanced Python (OOP, APIs)",
        "Flask & SQLAlchemy",
        "JavaScript / HTML & CSS",
        "Power BI + DAX",
        "Relational databases",
        "Git & version control",
        "Lean & Continuous Improvement",
        "Industrial Engineering",
        "Technical English (B2)",
      ],
    },
    contact: {
      section_label: "Contact",
      title: "Get in touch",
      desc: "Open to job opportunities, collaborations and partnerships.",
      github_desc: "Repositories and projects",
      linkedin_desc: "Professional profile",
      email_desc: "For opportunities",
      whatsapp_desc: "Quick contact",
      cv_title: "Download Resume",
      cv_desc: "Full version with all professional information and academic background.",
      cv_btn: "Download Resume (PDF)",
    },
    footer: {
      tagline: "Building solutions with purpose.",
      nav_label: "Navigation",
      contact_label: "Contact",
      rights: "All rights reserved.",
    },
  },
};

export type Translations = (typeof translations)["pt"];
