# CRM Iniciante (CRMiniciante)

CRM SaaS multi-empresa com pipeline Kanban de vendas, gestão de leads/negócios, registro de atividades e monetização via assinatura. Público: PMEs, freelancers e times de vendas que acham HubSpot/Pipedrive caros ou complexos demais. Projeto guiado pelo curso NoCode Starup. PRD completo em [docs/PRD.md](docs/PRD.md); plano de milestones em [docs/PLAN.md](docs/PLAN.md).

## Stack

- **Frontend**: Next.js 16 (App Router) + React 19 + TypeScript 5
- **UI**: Tailwind CSS 4 + shadcn/ui (temas claro/escuro com next-themes)
- **Backend/API**: Next.js API Routes / Server Actions
- **Banco + Auth**: Supabase (PostgreSQL + Row Level Security + Auth)
- **Pagamento**: Stripe (Checkout + webhooks + Customer Portal)
- **E-mail transacional**: Resend
- **Drag-and-drop**: @dnd-kit
- **Gráficos**: Recharts
- **Deploy**: Vercel (app) + Supabase (banco)

## Estrutura de pastas

```
/app
  /(marketing)       # landing page pública (Hero, Funcionalidades, Preços, CTA)
  /(auth)             # login, signup
  /(dashboard)        # área logada: kanban, leads, dashboard, settings
  /api                # rotas de API (ex.: webhook do Stripe)
/components
  /ui                 # componentes shadcn/ui
  /layout             # shell: sidebar, barra superior, cabeçalho de página
  /kanban             # board, colunas, cards de negócios
  /leads              # listagem, formulário, timeline de atividades
  /dashboard          # cards de métricas, gráfico de funil
/lib
  types.ts            # tipos de domínio
  /mock               # dados fictícios (até o backend)
  /supabase           # clients (server/browser) e queries
  /stripe             # helpers de checkout/webhook
  /email              # templates e envio via Resend
/docs
  PRD.md
  PLAN.md
  pipeflow-brand-guide-v2.md   # guia de identidade visual
```

## Convenções

- **TypeScript estrito** em todo o projeto.
- **Dark mode é o padrão**, e o usuário pode escolher tema claro, escuro ou o do sistema (seletor no cabeçalho, via `next-themes`; classe `dark` no `<html>`). Usar sempre os tokens de tema (definidos em `app/globals.css`, para os dois temas), nunca cores fixas. Para o acento como **texto ou foco**, usar `text-primary-ink` (e não `text-primary`), que garante contraste no tema claro; `bg-primary` serve para preenchimentos.
- **Server Components por padrão**; usar Client Components (`"use client"`) apenas onde há interatividade real (drag-and-drop do Kanban, formulários, dropdowns).
- **Multi-tenant via `workspace_id`**: toda tabela de dados (leads, negócios, atividades) carrega `workspace_id`; toda query deve respeitar o isolamento — reforçado via RLS no Supabase, nunca confiar apenas em filtro client-side.
- **Papéis**: `admin` (acesso total ao workspace) e `membro` (leads e negócios). Checagem de permissão sempre no servidor. Um usuário pode participar de vários workspaces e alterna entre eles pelo dropdown da sidebar.
- **Planos**: Free (até 2 colaboradores / 50 leads) e Pro (ilimitado, R$49/mês) — limites de plano validados no backend antes de criar recursos, não só na UI.
- Nomear rotas e componentes em português quando refletirem domínio de negócio do produto (ex.: `leads`, `negocios`), em inglês quando forem infraestrutura técnica (ex.: `lib/supabase/client.ts`).

## Identidade visual

O modelo visual é o guia [docs/pipeflow-brand-guide-v2.md](docs/pipeflow-brand-guide-v2.md) — **Editorial Brutalist × Fintech**. O nome do produto continua **CRM Iniciante** (o guia usa "PipeFlow" só como nome do exemplo); as cores e fontes do guia vivem como tokens em `app/globals.css`, não como o `pf-*` do Tailwind config do guia.

Referências de produto: HubSpot CRM, Pipedrive e DataCrazy — interface focada em vendas, sem a complexidade de ferramentas de automação de marketing. Do HubSpot: simplificar a experiência. Do Pipedrive: pipeline Kanban intuitivo como referência e modelo freemium acessível.

**Princípios**

- Contenção em vez de espetáculo: um único acento bem posicionado vale mais que vários efeitos.
- Os dados são a interface: o pipeline é o visual, sem enfeite decorativo.
- Tipografia com caráter, cantos retos (nenhum raio acima de 12px) e grade modular.
- Textura (ruído sutil no fundo) em vez de brilho.
- É uma ferramenta de trabalho diário do time de vendas, não uma landing page "consumer". O Kanban é o elemento central e deve ser o mais polido e responsivo.

**Cor** (tokens, nunca valores fixos nos componentes)

- Acento único: chartreuse `#CAFF33` (`bg-primary`, texto sobre ele em `text-primary-foreground`). Como texto/foco: `text-primary-ink`.
- Fundos do tema escuro: página `#0C0C0E`, superfícies `#141416` (`bg-card`) e `#1A1A1E` (`bg-surface-2`); bordas `#2A2A2E` (`border-border`) e `#1E1E22` (`border-border-subtle`). Texto: `#E8E8E8`, secundário `#8A8A8F` (`text-muted-foreground`).
- Pipeline (`bg-stage-1` a `bg-stage-6`): azul frio, teal, chartreuse, laranja, verde e vermelho — funcionais, não decorativas. Status usam `success`, `destructive`, `warning` (laranja) e `info` (azul).
- Tema claro: mesma identidade, com acento de preenchimento igual e cores de texto, status e etapas escurecidas para manter contraste mínimo de 4,5:1.

**Tipografia** (carregada com `next/font` em `app/layout.tsx`)

- **Syne** (`font-heading`): títulos e valores de métrica; negativo no tracking em títulos grandes.
- **DM Sans** (`font-sans`): corpo e rótulos de interface.
- **IBM Plex Mono** (`font-mono`): valores monetários, datas, rótulos de coluna e de tabela (maiúsculo, tracking de 0,15em), metadados e badges.

**Componentes e efeitos**

- Botão primário chartreuse; no hover, halo de 4px a 15% (sem glow).
- Status de lead: ponto de 8px + texto, sem caixa. Tabelas sem zebra; hover com `surface-2`; cabeçalho em mono maiúsculo.
- Sidebar: item ativo com chartreuse a 8% e texto de acento; hover com branco a 3%.
- Kanban: cabeçalho de coluna com ponto da etapa e nome em mono; card em `bg-card` com `border-border-subtle`, valor em mono na cor da etapa; no hover, borda de acento a 20% e barra de acento no topo; ao arrastar, card a 70% de opacidade e coluna de destino com borda de acento.
- Movimento com parcimônia: revelar de baixo para cima (16px) com stagger, sempre respeitando `prefers-reduced-motion`.
- **Não usar**: glassmorphism (`backdrop-filter`), texto com gradiente, partículas, neon glow/`text-shadow`, orbes flutuantes, cantos muito arredondados ou várias cores de acento competindo.

## Processo

O app é construído em milestones incrementais, detalhados em [docs/PLAN.md](docs/PLAN.md). Cada um tem branch própria e é um entregável testável, integrado na `master` via Pull Request antes de avançar para o próximo.

Ordem: setup → **interface completa com dados mock** (UI kit, landing, auth, shell, onboarding, leads, kanban, atividades, dashboard, configurações) → **backend camada por camada** (Supabase, auth, workspaces, leads, kanban, atividades, métricas, Stripe) → deploy.
