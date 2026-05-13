# Portfólio — Rodrigo Faxina

Portfólio profissional moderno desenvolvido com Next.js 14, React, Tailwind CSS, Framer Motion e TypeScript.

## Stack

- **Framework**: Next.js 14 (App Router)
- **UI**: React 18 + TypeScript
- **Estilo**: Tailwind CSS
- **Animações**: Framer Motion
- **Ícones**: Lucide React
- **Deploy**: Vercel

## Início rápido

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build de produção
npm run build

# Iniciar servidor de produção
npm start
```

Acesse: [http://localhost:3000](http://localhost:3000)

## Personalização

### Dados pessoais
Edite os arquivos em `components/` para atualizar:

| Arquivo | O que editar |
|---|---|
| `components/Navbar.tsx` | Links do GitHub |
| `components/Hero.tsx` | Título, descrição, links dos botões |
| `components/About.tsx` | Texto de apresentação, formação |
| `components/Stack.tsx` | Tecnologias do stack |
| `components/Projects.tsx` | Projetos, descrições, links |
| `components/Timeline.tsx` | Experiência e formação |
| `components/Contact.tsx` | Email, LinkedIn, WhatsApp, GitHub |
| `components/Footer.tsx` | Links e informações do footer |

### Currículo
Adicione o PDF do currículo em `public/curriculo-rodrigo-faxina.pdf` para ativar o botão de download.

### Links para atualizar
Busque e substitua `rodrigofaxina` pelo seu usuário real do GitHub.
Substitua os links do LinkedIn e WhatsApp em `components/Contact.tsx`.

## Deploy na Vercel

### Opção 1: Via CLI
```bash
# Instalar Vercel CLI globalmente
npm install -g vercel

# Deploy
vercel

# Deploy de produção
vercel --prod
```

### Opção 2: Via GitHub (Recomendado)
1. Suba o projeto para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com) e faça login
3. Clique em **"Add New Project"**
4. Selecione o repositório
5. Clique em **"Deploy"** — a Vercel detecta automaticamente Next.js

### Opção 3: Via GitHub Actions
Crie `.github/workflows/deploy.yml` e configure com seu Vercel token.

## Variáveis de ambiente (opcional)
Se necessário, crie um arquivo `.env.local`:
```env
NEXT_PUBLIC_GITHUB_URL=https://github.com/seuusuario
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/seuusuario
NEXT_PUBLIC_EMAIL=seu@email.com
```

## Estrutura do projeto

```
portfolio/
├── app/
│   ├── layout.tsx        # Layout raiz com SEO e metadata
│   ├── page.tsx          # Página principal
│   └── globals.css       # Estilos globais e utilitários
├── components/
│   ├── Loading.tsx        # Splash screen de carregamento
│   ├── Navbar.tsx         # Navegação fixa com blur
│   ├── Hero.tsx           # Seção hero com animações
│   ├── About.tsx          # Perfil e destaques
│   ├── Stats.tsx          # Métricas animadas
│   ├── Stack.tsx          # Grid de tecnologias
│   ├── Projects.tsx       # Cards de projetos
│   ├── Timeline.tsx       # Timeline de formação/exp.
│   ├── Experience.tsx     # Diferenciais profissionais
│   ├── Goals.tsx          # Objetivos de carreira
│   ├── Contact.tsx        # Links de contato + CV
│   └── Footer.tsx         # Rodapé + botão voltar ao topo
├── public/
│   └── curriculo-rodrigo-faxina.pdf  # Adicionar manualmente
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Performance

- Imagens otimizadas com `next/image`
- Fontes otimizadas com `next/font`
- Animações com `framer-motion` (only on client)
- Scroll suave nativo via CSS
- Lazy loading de componentes

## SEO

O arquivo `app/layout.tsx` inclui:
- Meta title e description
- Open Graph tags
- Twitter Card tags
- Robots meta
- Lang attribute em português
