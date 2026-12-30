<div align="center">

# 🧠 EduSexual PT

**Portal de Educação Sexual em Português Europeu**

Um espaço seguro, anónimo e acessível para aprender sobre saúde sexual e relações — sem tabus, com informação validada.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/Licença-Privado-red)]()

[🔗 Site](https://edusexual-pt.vercel.app) · [🎧 Podcast](https://podcasters.spotify.com/pod/show/edusexual) · [📋 Repo](https://github.com/SushiF5/edusexual-pt)

</div>

---

## ✨ Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| 🎯 **Perfis de Audiência** | Conteúdo adaptado para **Crianças**, **Jovens** e **Adultos/Educadores** |
| 📖 **Artigos & Áudio** | Temas com leitura em áudio integrada e carregamento progressivo |
| 🛠️ **Ferramentas Interativas** | Comparador de contracetivos (12 métodos), Mito ou Verdade (18 mitos), Quiz por tema (56 perguntas), Consentimento & Relações, Guia de Testes IST (8 ISTs e 7 centros em 5 regiões), Simulador do Ciclo Menstrual e 5 Guias Passo a Passo (incluindo PEP 72h e 1.ª Consulta SNS) |
| 📚 **Recursos, Glossário & FAQ** | 6 guias práticos e descarregáveis em PDF, glossário pesquisável (22 termos), 42 perguntas frequentes e recursos em Portugal |
| 📞 **Linhas & Direitos** | Contactos oficiais verificados em Portugal (SNS 24, Sexualidade em Linha, Linha Juventude, APAV, CIG, SOS Criança, Voz de Apoio) |
| 💬 **Tira Dúvidas** | Envio anónimo de perguntas via Telegram (com escape HTML e rate limiting) |
| 🎙️ **Podcast** | Integração RSS com player e transcrição do podcast "Descomplicando" |
| 🔍 **Pesquisa Global & Favoritos** | Pesquisa rápida (`Ctrl/⌘ + K` ou `F`) e favoritos guardados localmente |
| 🌐 **Multilingue & Acessibilidade** | PT / EN / ES, modo escuro, controlo de tamanho de texto, atalhos de teclado, botão de Saída Rápida (`Shift+Esc` ou duplo `Esc`) e conformidade WCAG 2.1 |
| 📱 **PWA Pronto a Instalar** | Manifesto web completo com ícones PNG (`192×192`, `512×512`, maskable e `apple-touch-icon.png`) |

## 🎨 Design

- **Primária:** `#2D5A5A`
- **Secundária:** `#F4A261`
- **Fundo:** `#FDFBF7`
- **Accent:** `#E9C46A`
- **Tipografia:** Outfit (headings) + Source Sans 3 (body)

## 🛠️ Stack Técnica

- **Framework:** Next.js 16 (App Router) + React 19
- **Linguagem:** TypeScript 5
- **Estilo:** Tailwind CSS 3
- **APIs internas:** `/api/podcast` (RSS), `/api/pdf` (`@react-pdf/renderer`), `/api/telegram` (Bot API), `/api/stitch/generate` (Google Stitch SDK)
- **Qualidade:** ESLint 9, Jest 30 + jest-axe, Playwright E2E, GitHub Actions CI
- **Deploy:** Vercel

## ⚙️ Variáveis de Ambiente

Copia `.env.example` para `.env.local` conforme as integrações que precisares:

```env
STITCH_API_KEY=
STITCH_PROJECT_ID=
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

## 🚀 Começar

```bash
# Clonar o repositório
git clone https://github.com/SushiF5/edusexual-pt.git
cd edusexual-pt

# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev
```

O site estará disponível em **http://localhost:3000**.

## ✅ Scripts Úteis

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build de produção
npm run typecheck    # Verificação TypeScript (tsc --noEmit)
npm run lint:eslint  # Análise ESLint em src/
npm test             # Testes unitários e de acessibilidade (Jest)
npm run test:e2e     # Testes E2E (Playwright)
npm run audit:bundle # Auditoria do bundle
```

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── api/
│   │   ├── pdf/            # Geração de guias em PDF
│   │   ├── podcast/        # RSS feed do podcast
│   │   ├── stitch/         # Geração de layouts com Stitch SDK
│   │   └── telegram/       # Envio anónimo de perguntas
│   ├── error.tsx           # Boundary de erro global
│   ├── not-found.tsx       # Página 404
│   ├── robots.ts           # robots.txt dinâmico
│   ├── sitemap.ts          # sitemap.xml dinâmico
│   ├── globals.css         # Estilos globais (Tailwind)
│   ├── layout.tsx          # Layout raiz, SEO, PWA e JSON-LD
│   └── page.tsx            # Shell principal com navegação por hash
├── components/             # Tabs, ferramentas interativas e modais acessíveis
├── contexts/               # Contextos de Podcast e Dúvidas
├── data/                   # Conteúdos estruturados (tópicos, FAQ, quizzes, linhas, ISTs, contracetivos)
├── i18n/                   # Internacionalização (PT, EN, ES)
├── lib/                    # Utilitários (rate limiting, focus trap, atalhos, contraste, PDF, Stitch)
└── __tests__/              # 43 suítes de testes (493 testes)
```

## 🔒 Privacidade

- **Sem registo** — não existem contas, logins ou passwords
- **100% anónimo** — o formulário de dúvidas não recolhe dados pessoais obrigatórios e os favoritos ficam apenas no navegador (`localStorage`)
- **Saída Rápida** — `Shift + Esc` (ou duplo toque em `Esc` sem modais abertos) limpa `sessionStorage` e redireciona imediatamente para um site neutro
- **Fontes oficiais** — baseado em [APF](https://apf.pt), [DGS](https://dgs.pt), [SNS 24](https://sns24.gov.pt), [SNS](https://www.sns.gov.pt), [IPDJ](https://ipdj.gov.pt) e [OMS](https://who.int)

## ⚕️ Aviso

Este site fornece informação educacional geral e não substitui aconselhamento médico personalizado. Para questões de saúde, consulta um profissional de saúde.

## 📄 Licença

Projeto privado. Todos os direitos reservados.
