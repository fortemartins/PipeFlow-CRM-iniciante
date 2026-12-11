# Plano de Execução — CRM Iniciante

Baseado em [PRD.md](PRD.md) e nas convenções de [CLAUDE.md](../CLAUDE.md).

Estratégia: construir a **interface completa primeiro** (com dados mockados), validando fluxo e UX de cada tela, e só depois conectar o **backend** (Supabase, Stripe, Resend) camada por camada. Isso permite testar a experiência visual cedo e isolar a complexidade de dados/permissões em milestones dedicados.

Cada milestone é uma branch própria, entregável e testável isoladamente antes do merge.

---

## M0 — Setup do Projeto

**Branch:** `setup/project-init`

**Objetivo:** preparar a base técnica do repositório para receber as próximas features.

- [ ] Criar projeto Next.js 14 (App Router) com TypeScript
- [ ] Configurar Tailwind CSS
- [ ] Instalar e configurar shadcn/ui
- [ ] Configurar ESLint/Prettier
- [ ] Criar estrutura de pastas (`/app`, `/components`, `/lib`, `/docs`) conforme CLAUDE.md
- [ ] Configurar `.env.example` com variáveis previstas (Supabase, Stripe, Resend)
- [ ] Subir repositório no GitHub

**Commit final:** `chore: setup inicial do projeto (next.js, typescript, tailwind, shadcn/ui)`

---

## M1 — Design System / UI Kit

**Branch:** `feature/ui-kit`

**Objetivo:** estabelecer os blocos visuais reutilizáveis antes de montar as telas.

- [ ] Definir tokens de tema Tailwind (cores, tipografia, espaçamento) inspirados em HubSpot/Pipedrive
- [ ] Instalar componentes shadcn/ui necessários (button, input, card, dialog, dropdown-menu, table, badge, avatar, select, tabs)
- [ ] Criar componentes compartilhados: `Sidebar`, `Topbar`, `PageHeader`
- [ ] Criar página de showcase/estilo (opcional, para validar tokens)

**Commit final:** `feat: design system e componentes base de UI`

---

## M2 — Landing Page

**Branch:** `feature/landing-page`

**Objetivo:** página pública de apresentação do produto.

- [ ] Seção Hero
- [ ] Seção Funcionalidades
- [ ] Seção Planos e Preços (Free vs Pro)
- [ ] Seção CTA
- [ ] Footer
- [ ] Responsividade mobile/desktop

**Commit final:** `feat: landing page pública do CRM Iniciante`

---

## M3 — Telas de Autenticação (UI)

**Branch:** `feature/auth-ui`

**Objetivo:** interfaces de login e cadastro, sem integração real ainda.

- [ ] Layout do route group `(auth)`
- [ ] Página de login
- [ ] Página de cadastro
- [ ] Estados de erro/carregamento (visuais, com mock)

**Commit final:** `feat: telas de login e cadastro (UI)`

---

## M4 — Shell do Dashboard e Navegação

**Branch:** `feature/dashboard-shell`

**Objetivo:** esqueleto da área logada, comum a todas as telas internas.

- [ ] Layout do route group `(dashboard)`
- [ ] Sidebar com navegação (Leads, Kanban, Dashboard, Configurações)
- [ ] Dropdown de troca de workspace (mock)
- [ ] Avatar/menu do usuário logado (mock)

**Commit final:** `feat: shell do dashboard com sidebar e navegação`

---

## M5 — UI de Leads e Contatos

**Branch:** `feature/leads-ui`

**Objetivo:** telas de gestão de leads com dados mockados.

- [ ] Listagem de leads com busca e filtros (status, responsável, data)
- [ ] Formulário de cadastro/edição de lead
- [ ] Página de detalhe do lead (perfil completo)
- [ ] Timeline de atividades (mock) na página de detalhe

**Commit final:** `feat: telas de listagem, cadastro e detalhe de leads (UI)`

---

## M6 — UI do Pipeline Kanban

**Branch:** `feature/kanban-ui`

**Objetivo:** board visual do funil de vendas, interativo, ainda sem persistência.

- [ ] Colunas do pipeline (Novo Lead → Fechado Ganho/Perdido)
- [ ] Cards de negócio (título, valor, lead, responsável, prazo)
- [ ] Drag-and-drop entre colunas com @dnd-kit (estado local)
- [ ] Modal de criação/edição de negócio (mock)

**Commit final:** `feat: pipeline kanban com drag-and-drop (UI)`

---

## M7 — UI de Registro de Atividades

**Branch:** `feature/activities-ui`

**Objetivo:** componentes de timeline e registro de interações.

- [ ] Componente de timeline cronológica
- [ ] Modal/form de nova atividade (ligação, e-mail, reunião, nota)
- [ ] Integração visual na página de detalhe do lead

**Commit final:** `feat: registro e timeline de atividades (UI)`

---

## M8 — UI do Dashboard de Métricas

**Branch:** `feature/metrics-ui`

**Objetivo:** visão consolidada de vendas, com dados mockados.

- [ ] Cards de métricas (total de leads, negócios abertos, valor do pipeline, taxa de conversão)
- [ ] Gráfico de funil de vendas com Recharts
- [ ] Lista de negócios do usuário com prazo próximo

**Commit final:** `feat: dashboard de métricas e gráfico de funil (UI)`

---

## M9 — Setup do Supabase

**Branch:** `backend/supabase-setup`

**Objetivo:** preparar a infraestrutura de dados real.

- [ ] Criar projeto no Supabase
- [ ] Configurar clients (server/browser) em `lib/supabase`
- [ ] Modelar schema inicial: `workspaces`, `profiles`, `members`, `leads`, `deals`, `activities`
- [ ] Ativar RLS nas tabelas com policies básicas por `workspace_id`

**Commit final:** `feat: setup do supabase e schema inicial do banco`

---

## M10 — Autenticação Real

**Branch:** `backend/auth`

**Objetivo:** conectar as telas de login/cadastro ao Supabase Auth.

- [ ] Integrar Supabase Auth nas telas de login e cadastro
- [ ] Middleware de proteção de rotas do `(dashboard)`
- [ ] Sessão persistente e logout
- [ ] Redirecionamento pós-login/pós-logout

**Commit final:** `feat: autenticação real com supabase auth`

---

## M11 — Multi-empresa (Workspaces)

**Branch:** `backend/workspaces`

**Objetivo:** habilitar múltiplos workspaces e colaboração.

- [ ] CRUD de workspace (criação no onboarding)
- [ ] Convite de colaboradores por e-mail via Resend
- [ ] Papéis Admin/Membro aplicados nas policies de RLS
- [ ] Troca de workspace ativo funcional (dropdown da sidebar)

**Commit final:** `feat: multi-empresa com convites e papéis de acesso`

---

## M12 — Backend de Leads e Contatos

**Branch:** `backend/leads`

**Objetivo:** persistir e consultar leads reais.

- [ ] CRUD de leads conectado ao Supabase
- [ ] Busca e filtros server-side
- [ ] Validação de limite do plano Free (50 leads)

**Commit final:** `feat: persistência real de leads e contatos`

---

## M13 — Backend do Pipeline Kanban

**Branch:** `backend/kanban`

**Objetivo:** persistir negócios e mudanças de etapa.

- [ ] CRUD de negócios (`deals`) vinculados a lead e responsável
- [ ] Persistência da etapa ao mover card (drag-and-drop)
- [ ] Sincronização otimista entre UI e banco

**Commit final:** `feat: persistência real do pipeline kanban`

---

## M14 — Backend de Atividades

**Branch:** `backend/activities`

**Objetivo:** persistir o histórico de interações do lead.

- [ ] CRUD de atividades vinculadas ao lead
- [ ] Timeline consumindo dados reais, ordenada cronologicamente

**Commit final:** `feat: persistência real de atividades e timeline`

---

## M15 — Backend do Dashboard de Métricas

**Branch:** `backend/metrics`

**Objetivo:** substituir dados mockados por métricas reais.

- [ ] Queries agregadas: total de leads, negócios abertos, valor do pipeline, taxa de conversão
- [ ] Dados reais no gráfico de funil
- [ ] Lista real de negócios com prazo próximo do usuário logado

**Commit final:** `feat: métricas e funil de vendas com dados reais`

---

## M16 — Monetização com Stripe

**Branch:** `backend/stripe`

**Objetivo:** habilitar o plano Pro e cobrança recorrente.

- [ ] Checkout Stripe para upgrade Free → Pro
- [ ] Webhook para ativar/desativar plano automaticamente
- [ ] Customer Portal para gerenciamento de assinatura
- [ ] Enforcement de limites de plano (colaboradores/leads) no backend

**Commit final:** `feat: monetização com stripe checkout e webhooks`

---

## M17 — Onboarding do Usuário

**Branch:** `feature/onboarding`

**Objetivo:** levar o usuário do cadastro ao primeiro uso (versão simples).

- [ ] Fluxo pós-cadastro: boas-vindas e criação do primeiro workspace
- [ ] Estados vazios com mensagem e botão de ação (leads, Kanban, dashboard)

**Commit final:** `feat: onboarding do usuário no primeiro acesso`

---

## M18 — Deploy e Produção

**Branch:** `chore/deploy-production`

**Objetivo:** publicar o produto em ambiente de produção.

- [ ] Configurar variáveis de ambiente na Vercel (Supabase, Stripe, Resend)
- [ ] Configurar webhook do Stripe apontando para produção
- [ ] Deploy de produção na Vercel
- [ ] Configurar domínio (se aplicável)
- [ ] Teste end-to-end em produção (cadastro → workspace → lead → kanban → atividade → dashboard → upgrade Pro)

**Commit final:** `chore: deploy de produção e configuração final`
