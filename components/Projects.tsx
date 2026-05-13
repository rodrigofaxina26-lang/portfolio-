"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle, BarChart3, Activity, Eye } from "lucide-react";
import { useState } from "react";
import ProjectModal, { type ProjectModalData } from "./ProjectModal";
import { useApp } from "@/contexts/AppContext";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

interface Project {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  features: string[];
  results: string[];
  techs: string[];
  github: string;
  status: string;
  badge?: string;
  modal: ProjectModalData;
}

const projects: Project[] = [
  {
    number: "01",
    title: "Controle de Cartões Amarelo/Vermelho",
    subtitle: "Sistema web de qualidade · Python / Flask / SQLite",
    description:
      "Sistema web para registro, acompanhamento e análise de cartões de não conformidade em processos de fabricação. Centraliza informações dispersas em uma plataforma única com dashboards, relatórios gerenciais, análise de Pareto e exportação para Excel.",
    problem:
      "Controle manual de cartões gerava perda de histórico, falta de rastreabilidade e baixa agilidade para gerar indicadores. Informações ficavam dispersas em planilhas e controles físicos.",
    features: [
      "Dashboard com KPIs: cartões abertos, concluídos, atrasados e tempo médio",
      "Cadastro com foto como evidência visual do problema",
      "Filtros por produto, área, tipo de cartão e período",
      "Relatórios por área, por dia e por tempo de encerramento",
      "Análise de Pareto dos problemas mais recorrentes",
      "Exportação para Excel com filtros de tipo, status e período",
      "Seleção dinâmica de máquinas por área no formulário",
    ],
    results: [
      "477 cartões registrados · 194 produtos · 167.909 peças controladas",
      "Rastreabilidade total com fotos vinculadas a cada registro",
      "Pareto: oxidação identificada como principal causa (39 registros)",
      "Substituição completa de controles manuais e planilhas isoladas",
    ],
    techs: ["Python", "Flask", "SQLAlchemy", "SQLite", "JavaScript", "HTML/CSS", "OpenPyXL", "Matplotlib"],
    github: "https://github.com/rodrigofaxina26-lang",
    status: "Em produção",
    badge: "477 registros reais",
    modal: {
      number: "01",
      title: "Controle de Cartões Amarelo/Vermelho",
      subtitle: "Sistema web de qualidade · Python / Flask / SQLite",
      description:
        "Plataforma web completa para gestão de cartões de não conformidade na indústria automotiva. Cadastro, acompanhamento, relatórios, Pareto e exportação Excel.",
      screenshots: [
        {
          src: "/screenshots/Projeto%201/cartoes-dashboard.JPG",
          screen: "Dashboard Geral",
          caption:
            "Painel principal com indicadores em tempo real: 246 cartões em aberto, 231 concluídos e tempo médio de encerramento. Visão rápida da situação atual da qualidade.",
        },
        {
          src: "/screenshots/Projeto%201/cartoes-cadastro.JPG",
          screen: "Cadastro de Novo Cartão",
          caption:
            "Formulário de registro com código do cartão, tipo (amarelo/vermelho), quantidade de entrada, código do produto, área, ponto de identificação e upload de fotos como evidência.",
        },
        {
          src: "/screenshots/Projeto%201/cartoes-listagem.JPG",
          screen: "Listagem de Lotes",
          caption:
            "Todos os lotes cadastrados com filtros por código de peça, código do cartão e período. Exibe tipo, foto, quantidades de entrada, liberada e refugo, área, responsável e data.",
        },
        {
          src: "/screenshots/Projeto%201/cartoes-concluidos.JPG",
          screen: "Lotes Concluídos",
          caption:
            "Painel de lotes encerrados com histórico completo: data de abertura, conclusão, problema registrado, disposição tomada (retrabalho, uso como está, sucata) e status.",
        },
        {
          src: "/screenshots/Projeto%201/cartoes-relatorio-area.JPG",
          screen: "Relatório por Área",
          caption:
            "Distribuição dos cartões por área produtiva com gráfico de pizza e tabela detalhada. Prensa Pesada concentra 197 registros dos 477 totais, seguida por PA (112) e Prensa Automática (72).",
        },
        {
          src: "/screenshots/Projeto%201/cartoes-relatorio-dia.JPG",
          screen: "Relatório por Dia — Gráficos",
          caption:
            "Run charts de cartões abertos vs concluídos e peças bloqueadas com cartão amarelo. Top 3 produtos com mais peças bloqueadas no período selecionado.",
        },
        {
          src: "/screenshots/Projeto%201/cartoes-relatorio-dia2.JPG",
          screen: "Relatório por Dia — Tabela",
          caption:
            "Tabela diária detalhada com total de abertos, concluídos, bloqueados e quantidade de peças por data. Histórico completo de 10/03/2026 até o período atual.",
        },
        {
          src: "/screenshots/Projeto%201/cartoes-aberto.JPG",
          screen: "Cartões em Aberto",
          caption:
            "Listagem dos cartões amarelos ainda pendentes com área, ponto, atividade, responsável, data de abertura, dias em aberto e descrição do problema para acompanhamento de prazos.",
        },
        {
          src: "/screenshots/Projeto%201/cartoes-tempo.JPG",
          screen: "Tempo para Encerrar",
          caption:
            "Análise de tempo de encerramento dos 231 cartões concluídos: tempo médio de 20,2 dias, menor tempo 0 dias, maior tempo 56 dias. Tabela individual por lote com status no prazo.",
        },
        {
          src: "/screenshots/Projeto%201/cartoes-pareto.JPG",
          screen: "Gráfico de Pareto",
          caption:
            "Pareto dos problemas mais recorrentes com linha de 80% e percentual acumulado. Oxidação lidera com 39 registros, seguida de marcas de cavaco (20), rebarbas (19) e trinca (11).",
        },
      ],
    },
  },
  {
    number: "02",
    title: "Dashboard de Falhas — falhas_python",
    subtitle: "Dashboard web · Python / Flask / Chart.js / Regex",
    description:
      "Dashboard web para consulta e análise de imagens de falhas industriais da Pro Metal. Identifica automaticamente código da peça, cliente e modo de falha pelo nome do arquivo, organizando mais de 22 mil imagens em uma galeria filtrável com estatísticas.",
    problem:
      "Fotos de defeitos armazenadas em pastas de rede sem padronização e difícil rastreabilidade, tornando lenta a consulta por peça, o treinamento de inspetores e a análise de recorrência.",
    features: [
      "Identificação automática de cliente, peça e modo de falha pelo nome do arquivo",
      "Filtros por cliente, peça, falha e período (7/15/30 dias ou intervalo)",
      "Galeria visual com modal de ampliação, zoom por scroll e arraste",
      "Estatísticas com gráfico de barras (Chart.js) dos defeitos mais recorrentes",
      "Sincronização automática com pasta de rede (sync_imagens.py)",
      "Controle de duplicidade por hash MD5 — evita reimportação",
      "12 prefixos de clientes mapeados: FORVIA, HWASHIN, BOSCH, MARELLI e mais",
      "Navegação por teclado entre imagens",
    ],
    results: [
      "22.984 imagens armazenadas · 15.052 mapeadas automaticamente",
      "532 peças identificadas · 14 prefixos de clientes reconhecidos",
      "Principais falhas identificadas: falta de material, marca de cavaco e trinca",
      "Consulta que levava minutos em pastas reduzida a segundos com filtros",
    ],
    techs: ["Python", "Flask", "Chart.js", "Regex", "Hash MD5", "JavaScript", "HTML/CSS", "PyInstaller"],
    github: "https://github.com/rodrigofaxina26-lang",
    status: "Em produção",
    badge: "22k+ imagens mapeadas",
    modal: {
      number: "02",
      title: "Dashboard de Falhas — falhas_python",
      subtitle: "Dashboard web · Python / Flask / Chart.js / Regex",
      description:
        "Dashboard web que transforma pastas de imagens de defeitos em uma base consultável com galeria visual, filtros e estatísticas automáticas de recorrência.",
      screenshots: [
        {
          src: "/screenshots/Projeto%202/Tela%20principal.JPG",
          screen: "Tela Principal",
          caption:
            "Dashboard principal com galeria de imagens de falhas. Filtros por cliente, peça, modo de falha e período. Cada imagem é catalogada automaticamente a partir do nome do arquivo, identificando código da peça e tipo de defeito.",
        },
        {
          src: "/screenshots/Projeto%202/Cliente%20escolhido%20e%20pe%C3%A7a%20dropdow%20com%20defeitos.jpg",
          screen: "Filtro por Cliente e Peça",
          caption:
            "Seleção de cliente com dropdown de peças e modos de falha disponíveis. O sistema mapeia automaticamente os prefixos (ARV, CFEL, HWS, BOS...) para identificar o cliente e listar apenas as peças e defeitos presentes na base.",
        },
        {
          src: "/screenshots/Projeto%202/Grafico%20de%20barras%20com%20frequencia.JPG",
          screen: "Estatísticas de Recorrência",
          caption:
            "Gráfico de barras (Chart.js) com ranking dos modos de falha mais recorrentes na base de imagens. Falta de material, marca de cavaco e trinca são os defeitos com maior frequência — visualização gerada automaticamente a partir das imagens mapeadas.",
        },
      ],
    },
  },
  {
    number: "03",
    title: "Dashboard de Gestão de Refugo",
    subtitle: "Dashboard analítico · Python / Flask / Pandas / Plotly",
    description:
      "Dashboard web que automatiza a análise de refugos industriais das frentes SCI e SPR. Lê planilhas .xlsb da rede corporativa, calcula indicadores de quantidade e custo e entrega rankings, Pareto e gráficos de evolução interativos no navegador.",
    problem:
      "Análise de refugo dependia de filtros manuais em planilhas, com baixa agilidade para identificar os maiores impactos em quantidade e custo e dificuldade de priorizar ações corretivas.",
    features: [
      "Leitura automática de base Excel .xlsb diretamente da rede",
      "Cache inteligente: recarrega apenas quando há alteração no arquivo",
      "Filtros por período, produto, SCI e SPR de forma independente",
      "Evolução diária de quantidade e custo de refugo em gráficos de linha",
      "Top 10 produtos por quantidade e custo para SCI e SPR",
      "Top 3 problemas do dia por quantidade e por custo financeiro",
      "Pareto de modos de falha para priorização de ações corretivas",
      "Análise detalhada por produto com principais modos de falha",
    ],
    results: [
      "Eliminação de consolidações manuais em planilhas",
      "Identificação ágil dos produtos com maior impacto em quantidade e custo",
      "Pareto automatizado para priorização de ações corretivas",
      "Análise SCI e SPR separada com comparativo financeiro integrado",
    ],
    techs: ["Python", "Flask", "Pandas", "PyXLSB", "Plotly.js", "HTML/CSS", "JavaScript"],
    github: "https://github.com/rodrigofaxina26-lang",
    status: "Em produção",
    badge: "SCI + SPR · Custo e quantidade",
    modal: {
      number: "03",
      title: "Dashboard de Gestão de Refugo",
      subtitle: "Dashboard analítico · Python / Flask / Pandas / Plotly",
      description:
        "Dashboard que automatiza a análise de refugos das frentes SCI e SPR, com filtros, rankings, Pareto e evolução diária de quantidade e custo.",
      screenshots: [
        {
          src: "/screenshots/Projeto%203/refugo-dashboard.JPG",
          screen: "Dashboard Principal",
          caption:
            "Tela inicial com busca de Top 3 defeitos por produto, botão TOP 3 do dia com seleção de data e seção de Pareto por modo de falha para SCI e SPR.",
        },
        {
          src: "/screenshots/Projeto%203/refugo-top3.JPG",
          screen: "Top 3 do Dia",
          caption:
            "Resultado do Top 3 em 2026-05-08 (67 registros): maiores quantidades e maiores custos. Exibe produto, modo de falha, quantidade de peças e custo em R$ para cada posição.",
        },
        {
          src: "/screenshots/Projeto%203/refugo-evolucao.JPG",
          screen: "Evolução de Refugos",
          caption:
            "Gráficos de linha com evolução diária da quantidade de refugos e do custo total em R$ no período. Identifica picos, tendências e impacto de ações corretivas ao longo do tempo.",
        },
      ],
    },
  },
  {
    number: "04",
    title: "Safety Launch",
    subtitle: "Painel de monitoramento · Python / Dash / Plotly",
    description:
      "Painel web para acompanhamento de produtos em fase de lançamento, com controle de inspeção, contenção e refúgo. Calcula automaticamente o status de liberação por produto com base na regra de 90 dias sem falha e atualiza os dados a cada 5 minutos.",
    problem:
      "Acompanhamento de lançamentos feito manualmente em planilhas, sem padronização do critério de 90 dias e sem visibilidade consolidada dos indicadores de inspeção e refúgo por produto.",
    features: [
      "KPIs: total inspecionado, refugo, horas acumuladas e horas no mês",
      "Status automático por produto: Em Contenção ou Liberado (regra 90 dias)",
      "Análise de defeitos por produto com filtro por mês",
      "Gráfico comparativo: Inspeção vs Refugo por produto (eixos independentes)",
      "Top 3 problemas do dia por quantidade e por custo",
      "Pareto de modos de falha para SCI e SPR",
      "Cache local: mantém última leitura válida mesmo sem rede",
      "Atualização automática a cada 5 minutos",
    ],
    results: [
      "378 registros · 41 produtos · 436.040 peças inspecionadas analisadas",
      "5.412 refugos e 2.272,6 horas de inspeção acompanhadas",
      "Padronização automática do critério de 90 dias sem falha",
      "Eliminação de cálculos manuais e consultas individuais em planilhas",
    ],
    techs: ["Python", "Dash", "Pandas", "Plotly", "Excel (.xlsb)", "Pickle/Cache", "HTML/CSS"],
    github: "https://github.com/rodrigofaxina26-lang",
    status: "Em produção",
    badge: "41 produtos · 436k peças",
    modal: {
      number: "04",
      title: "Safety Launch",
      subtitle: "Painel de monitoramento · Python / Dash / Plotly",
      description:
        "Painel de acompanhamento de lançamentos com status automático de 90 dias, KPIs de inspeção e análise de defeitos por produto.",
      screenshots: [
        {
          src: "/screenshots/Projeto%204/safety-kpis.JPG",
          screen: "Painel de KPIs",
          caption:
            "Cabeçalho institucional com identidade Pro Metal e indicadores principais: 436.040 peças inspecionadas, status EM CONTENÇÃO (44/90 dias), 72,5 horas acumuladas, 26,7 horas no mês e 5.412 de refugo total.",
        },
        {
          src: "/screenshots/Projeto%204/safety-defeitos.JPG",
          screen: "Análise de Defeitos por Produto",
          caption:
            "Seleção de produto (CON000035) e mês para análise detalhada. Gráfico de barras mostrando Marca de Cavaco com 54 ocorrências e Total Geral de 107 refugos para o produto selecionado.",
        },
        {
          src: "/screenshots/Projeto%204/safety-comparativos.JPG",
          screen: "Visão Geral: Inspeção vs Refugo",
          caption:
            "Comparativo consolidado por produto com eixos independentes: quantidade inspecionada (esquerda) e quantidade refugada (direita). MR10023A destaca-se com 62k peças inspecionadas e maior volume de refugo.",
        },
      ],
    },
  },
  {
    number: "05",
    title: "Dashboard de Controle de Qualidade",
    subtitle: "Dashboard web · Python / Dash / Plotly / Pandas",
    description:
      "Dashboard web para acompanhamento de indicadores de controle de qualidade e inspeção da Pro-Metal. Lê automaticamente uma planilha Excel da rede, trata os dados e apresenta gráficos interativos com atualização a cada 5 minutos.",
    problem:
      "Acompanhamento dos dados de qualidade dependia de consulta manual em planilhas, dificultando a visualização rápida dos indicadores e reduzindo a velocidade de resposta da equipe.",
    features: [
      "Leitura automática da planilha Excel da rede (aba dados_dashboard)",
      "Atualização automática a cada 5 minutos sem reiniciar a aplicação",
      "Gráfico de pizza com distribuição do volume por status de inspeção",
      "Filtro interativo por status ativo",
      "Gráfico de barras com Top 25 códigos + linha de não conformidades (eixo duplo)",
      "Tratamento automático de dados inconsistentes (vazios, NaN, zeros)",
      "Interface profissional com logo da empresa e layout corporativo",
    ],
    results: [
      "Eliminação de análises manuais em planilhas para geração de indicadores",
      "Identificação mais rápida dos códigos com maior volume inspecionado",
      "Comparação visual direta entre volume inspecionado e não conformidades",
      "Maior padronização na comunicação dos dados para reuniões e gestão",
    ],
    techs: ["Python", "Dash", "Plotly", "Pandas", "Excel", "CSS"],
    github: "https://github.com/rodrigofaxina26-lang",
    status: "Em produção",
    modal: {
      number: "05",
      title: "Dashboard de Controle de Qualidade",
      subtitle: "Dashboard web · Python / Dash / Plotly / Pandas",
      description:
        "Dashboard que transforma dados operacionais de inspeção em gráficos interativos, com atualização automática e filtros por status.",
      screenshots: [
        {
          src: "/screenshots/Projeto%205/Grafico%20de%20pizza.JPG",
          screen: "Distribuição por Status",
          caption:
            "Gráfico de pizza com a distribuição do volume de inspeção por status. Permite visualizar rapidamente como os itens estão distribuídos entre os diferentes estados do processo de qualidade.",
        },
        {
          src: "/screenshots/Projeto%205/Grafico%20de%20inspe%C3%A7%C3%A3o.JPG",
          screen: "Volume Inspecionado por Código",
          caption:
            "Gráfico de barras com os 25 códigos de maior volume de inspeção para o status selecionado. A linha sobreposta indica a quantidade de não conformidades, permitindo comparar inspeção e NC no mesmo painel com eixos independentes.",
        },
      ],
    },
  },
  {
    number: "06",
    title: "Sistema de Controle de Solda e Rastreabilidade",
    subtitle: "Sistema web industrial · Python / Flask / SQLite / Bootstrap",
    description:
      "Aplicação web completa para controle de produção e rastreabilidade em processos de soldagem. Centraliza cadastros, lotes, testes de qualidade, evidências fotográficas, planos de controle e inspeções hora a hora em uma única plataforma interna.",
    problem:
      "Informações de produção e qualidade espalhadas entre planilhas, formulários físicos e fotos em pastas locais, dificultando rastreabilidade, auditorias e geração de relatórios confiáveis.",
    features: [
      "Dashboard com KPIs: lotes OK, retrabalho, refugo e lotes sem teste",
      "CRUDs completos: clientes, peças, máquinas e funcionários",
      "Registro de lotes com operador, preparador, inspetor e resultado",
      "Testes de solda: planicidade, carbono, dimensões, amperagem e mais",
      "Evidências fotográficas vinculadas ao lote (PNG, JPG, WEBP...)",
      "Importação inteligente de planos de controle via Excel (XLSX/XLSM)",
      "Inspeção hora a hora com resultado automático OK/NOK por tolerância",
      "Relatório de produção filtrável por lote, cliente, resultado e data",
      "Histórico de inspeções por rodada com bloqueio após liberação final",
    ],
    results: [
      "Rastreabilidade total: cliente → peça → lote → equipe → inspeções",
      "Eliminação de planilhas soltas e registros físicos isolados",
      "Redução de retrabalho administrativo com importação de planos via Excel",
      "Suporte a auditorias internas e externas com histórico completo",
    ],
    techs: ["Python", "Flask", "SQLAlchemy", "SQLite", "Bootstrap 5", "Chart.js", "OpenPyXL", "Jinja2"],
    github: "https://github.com/rodrigofaxina26-lang",
    status: "Em produção",
    modal: {
      number: "06",
      title: "Sistema de Controle de Solda e Rastreabilidade",
      subtitle: "Sistema web industrial · Python / Flask / SQLite / Bootstrap",
      description:
        "Sistema web para rastreabilidade de lotes, inspeções, planos de controle e testes de qualidade em processos de soldagem industrial.",
      screenshots: [
        {
          src: "/screenshots/Projeto%206/Tela%20principal%20com%20dashboards.JPG",
          screen: "Dashboard Principal",
          caption:
            "Tela inicial com KPIs gerenciais: total de lotes do mês, lotes OK, retrabalhos, refugos, lotes sem teste e total de fotos cadastradas. Gráfico de resultados e lista dos últimos lotes registrados.",
        },
        {
          src: "/screenshots/Projeto%206/Dados%20do%20lote%20com%20evidencias.JPG",
          screen: "Dados do Lote com Evidências",
          caption:
            "Tela de registro do lote com data de produção, peça, cliente, máquina, operador, preparador, inspetor, resultado (OK/retrabalho/refugo) e upload de evidências fotográficas vinculadas ao lote.",
        },
        {
          src: "/screenshots/Projeto%206/Aba%20de%20planos%20de%20controle.JPG",
          screen: "Planos de Controle",
          caption:
            "Gerenciamento dos planos de controle por peça. Cada peça pode ter seu próprio plano com itens dimensionais, visuais, booleanos e de texto. Suporte à criação manual ou importação via Excel.",
        },
        {
          src: "/screenshots/Projeto%206/Caracteristicas%20do%20plano%20de%20controle.JPG",
          screen: "Características do Plano",
          caption:
            "Detalhamento dos itens do plano de controle: tipo de característica, limites mínimo e máximo, unidade de medida. Base para avaliação automática OK/NOK durante a inspeção.",
        },
        {
          src: "/screenshots/Projeto%206/Importa%C3%A7%C3%A3o%20do%20plano%20de%20controle%20excel%20em%20digital.JPG",
          screen: "Importação do Plano via Excel",
          caption:
            "Importação inteligente de planos de controle a partir de arquivos XLSX/XLSM da empresa. O sistema percorre abas visíveis, extrai características, infere tipos e identifica limites automaticamente.",
        },
        {
          src: "/screenshots/Projeto%206/Aba%20para%20o%20inspetor%20ver%20qual%20processo%20liberar.JPG",
          screen: "Fila de Liberação",
          caption:
            "Tela do inspetor com a listagem de lotes aguardando liberação. Permite visualizar quais processos precisam de inspeção e iniciar o registro hora a hora diretamente pela interface.",
        },
        {
          src: "/screenshots/Projeto%206/Aba%20liberacao.JPG",
          screen: "Liberação de Inspeção",
          caption:
            "Registro de inspeção com data, hora, responsável e equipamento de medição utilizado. Cada rodada agrupa os valores medidos por item do plano de controle.",
        },
        {
          src: "/screenshots/Projeto%206/Hora%20a%20hora%20do%20inspetor%20de%20qualidade.JPG",
          screen: "Controle Hora a Hora",
          caption:
            "Histórico de inspeções registradas ao longo do processo. O sistema avalia automaticamente OK/NOK para itens dimensionais com base nos limites do plano. Novos lançamentos são bloqueados após liberação final.",
        },
        {
          src: "/screenshots/Projeto%206/Aba%20relatorios%20com%20informacoes.JPG",
          screen: "Relatório de Produção",
          caption:
            "Relatório filtrável por número de lote, código de peça, cliente, resultado e período. Exibe totais, percentuais de OK/retrabalho/refugo, dados de equipe e status dos testes. Permite impressão e salvamento em PDF.",
        },
      ],
    },
  },
];

export default function Projects() {
  const { t } = useApp();
  const [modalProject, setModalProject] = useState<ProjectModalData | null>(null);

  return (
    <>
      <section id="projetos" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">
              {t.projects.section_label}
            </p>
            <h2 className="mb-3 text-3xl font-bold text-text-primary sm:text-4xl">
              {t.projects.title}
            </h2>
            <p className="mx-auto max-w-lg text-[15px] text-text-muted">
              {t.projects.desc}
            </p>
          </motion.div>

          {/* Projects */}
          <div className="space-y-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="group overflow-hidden rounded-2xl border border-border-subtle bg-overlay-1 transition-all hover:border-border-default hover:bg-overlay-2"
              >
                <div className="grid lg:grid-cols-5">
                  {/* Left */}
                  <div className="flex flex-row items-center justify-between border-b border-border-subtle p-5 lg:flex-col lg:items-start lg:justify-between lg:border-b-0 lg:border-r lg:col-span-1 lg:p-6">
                    <span className="text-4xl font-black text-blue-500/20 lg:text-5xl">
                      {project.number}
                    </span>
                    <div className="flex flex-row gap-2 lg:flex-col lg:items-start">
                      <span className="flex items-center gap-1.5 text-xs font-medium text-text-muted">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {project.status}
                      </span>
                      {project.badge && (
                        <span className="rounded-full border border-blue-500/20 bg-blue-500/8 px-2.5 py-1 text-[10px] font-medium text-blue-400">
                          {project.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right */}
                  <div className="p-5 lg:col-span-4 lg:p-7">
                    <div className="mb-4">
                      <p className="mb-0.5 text-xs text-text-subtle">{project.subtitle}</p>
                      <h3 className="text-lg font-bold text-text-primary">{project.title}</h3>
                    </div>

                    <p className="mb-5 text-sm leading-relaxed text-text-muted">
                      {project.description}
                    </p>

                    <div className="mb-5 grid gap-4 sm:grid-cols-3">
                      <div>
                        <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-text-subtle">
                          <Activity size={10} />
                          {t.projects.col_problem}
                        </p>
                        <p className="text-xs leading-relaxed text-text-muted">{project.problem}</p>
                      </div>
                      <div>
                        <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-text-subtle">
                          <CheckCircle size={10} />
                          {t.projects.col_features}
                        </p>
                        <div className="space-y-1.5">
                          {project.features.slice(0, 5).map((f) => (
                            <div key={f} className="flex items-start gap-1.5">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-overlay-10" />
                              <p className="text-xs text-text-muted">{f}</p>
                            </div>
                          ))}
                          {project.features.length > 5 && (
                            <p className="text-[10px] text-text-subtle">
                              +{project.features.length - 5} {t.projects.more_features}
                            </p>
                          )}
                        </div>
                      </div>
                      <div>
                        <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-text-subtle">
                          <BarChart3 size={10} />
                          {t.projects.col_results}
                        </p>
                        <div className="space-y-1.5">
                          {project.results.map((r) => (
                            <div key={r} className="flex items-start gap-1.5">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-500/60" />
                              <p className="text-xs font-medium text-text-secondary">{r}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techs.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-border-subtle bg-overlay-2 px-2.5 py-1 text-[11px] text-text-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        {/* Ver projeto button — only if has screenshots */}
                        {project.modal.screenshots.length > 0 && (
                          <button
                            onClick={() => setModalProject(project.modal)}
                            className="flex items-center gap-1.5 rounded-lg border border-blue-500/25 bg-blue-500/8 px-4 py-2 text-xs font-medium text-blue-400 transition-all hover:bg-blue-500/15"
                          >
                            <Eye size={12} />
                            {t.projects.btn_view}
                          </button>
                        )}
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 rounded-lg border border-border-subtle bg-overlay-2 px-4 py-2 text-xs font-medium text-text-secondary transition-all hover:border-border-strong hover:text-text-primary"
                        >
                          <GithubIcon size={12} />
                          {t.projects.btn_code}
                          <ArrowUpRight size={11} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* GitHub CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-10 text-center"
          >
            <a
              href="https://github.com/rodrigofaxina26-lang"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/8 bg-overlay-1 px-6 py-3 text-sm text-text-muted transition-all hover:border-border-strong hover:text-text-secondary"
            >
              <GithubIcon size={15} />
              {t.projects.github_cta}
              <ArrowUpRight size={13} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </>
  );
}
