# CRM Iniciante (CRMiniciante)

CRM SaaS multi-empresa com pipeline Kanban de vendas, gestão de leads/negócios, registro de atividades e monetização via assinatura. Público: PMEs, freelancers e times de vendas que acham HubSpot/Pipedrive caros ou complexos demais. Projeto guiado pelo curso NoCode Starup. PRD completo em [docs/PRD.md](docs/PRD.md); plano de milestones em [docs/PLAN.md](docs/PLAN.md).

## Stack

- **Frontend**: Next.js 16 (App Router) + React 19 + TypeScript 5
- **UI**: Tailwind CSS 4 + shadcn/ui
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
```

## Convenções

- **TypeScript estrito** em todo o projeto.
- **Dark mode é o padrão** (classe `dark` no `<html>`); usar sempre os tokens de tema, nunca cores fixas.
- **Server Components por padrão**; usar Client Components (`"use client"`) apenas onde há interatividade real (drag-and-drop do Kanban, formulários, dropdowns).
- **Multi-tenant via `workspace_id`**: toda tabela de dados (leads, negócios, atividades) carrega `workspace_id`; toda query deve respeitar o isolamento — reforçado via RLS no Supabase, nunca confiar apenas em filtro client-side.
- **Papéis**: `admin` (acesso total ao workspace) e `membro` (leads e negócios). Checagem de permissão sempre no servidor. Um usuário pode participar de vários workspaces e alterna entre eles pelo dropdown da sidebar.
- **Planos**: Free (até 2 colaboradores / 50 leads) e Pro (ilimitado, R$49/mês) — limites de plano validados no backend antes de criar recursos, não só na UI.
- Nomear rotas e componentes em português quando refletirem domínio de negócio do produto (ex.: `leads`, `negocios`), em inglês quando forem infraestrutura técnica (ex.: `lib/supabase/client.ts`).

## Identidade visual

Referências: HubSpot CRM, Pipedrive e DataCrazy — interface limpa, focada em vendas, sem a complexidade de ferramentas de automação de marketing.

- Do HubSpot: simplificar a experiência, focando apenas em vendas.
- Do Pipedrive: pipeline Kanban intuitivo como referência e modelo freemium acessível.

- Pipeline Kanban é o elemento visual central do produto; deve ser o mais polido e responsivo.
- Componentes de base via shadcn/ui, customizados com tokens de tema Tailwind (cores, espaçamento, tipografia a definir na primeira etapa de UI).
- Estilo geral: clean, profissional, orientado a produtividade — não é uma landing page "consumer", é uma ferramenta de trabalho diário do time de vendas.

## Processo

O app é construído em milestones incrementais, detalhados em [docs/PLAN.md](docs/PLAN.md). Cada um tem branch própria e é um entregável testável, integrado na `master` via Pull Request antes de avançar para o próximo.

Ordem: setup → **interface completa com dados mock** (UI kit, landing, auth, shell, onboarding, leads, kanban, atividades, dashboard, configurações) → **backend camada por camada** (Supabase, auth, workspaces, leads, kanban, atividades, métricas, Stripe) → deploy.
