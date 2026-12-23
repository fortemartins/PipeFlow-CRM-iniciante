# Plano de Execução — CRM Iniciante

Baseado em [PRD.md](PRD.md) e nas convenções de [CLAUDE.md](../CLAUDE.md).

## Estratégia

1. **Interface primeiro, com dados mock:** todas as telas são construídas e validadas visualmente com dados de exemplo, sem banco.
2. **Backend depois, camada por camada:** Supabase, autenticação, workspaces, leads, Kanban, atividades, métricas e Stripe substituem os dados mock, um de cada vez.
3. **Deploy no fim:** publicação em produção na Vercel, com teste completo do fluxo.

Assim a experiência do produto pode ser testada cedo, e a complexidade de dados, permissões e pagamento fica isolada em etapas próprias.

## Fluxo de trabalho

- Cada milestone tem sua própria branch, criada a partir da `master` atualizada.
- Ao concluir, o milestone é testado, revisado e integrado na `master` via Pull Request antes de começar o próximo.
- Cada milestone termina com o commit final indicado.

---

# Fase 0 — Setup

## M0 — Setup do Projeto

**Branch:** `setup/project-init`

**Objetivo:** preparar a base técnica do repositório para receber as próximas features.

- [x] Criar projeto Next.js 16 (App Router) + React 19 com TypeScript
- [x] Configurar Tailwind CSS 4
- [x] Instalar e configurar shadcn/ui
- [x] Configurar ESLint e Prettier
- [x] Criar estrutura de pastas (`/app`, `/components`, `/lib`, `/docs`) conforme CLAUDE.md
- [x] Criar `.env.example` com as variáveis previstas (Supabase, Stripe, Resend)
- [x] Subir repositório no GitHub
- [x] Documentar o produto: PRD, CLAUDE.md e este plano
- [x] Abrir Pull Request e integrar na `master`

**Commit final:** `chore: setup inicial do projeto (next.js, typescript, tailwind, shadcn/ui)`

---

# Fase 1 — Interface (dados mock)

## M1 — Design System / UI Kit

**Branch:** `feature/ui-kit`

**Objetivo:** estabelecer os blocos visuais reutilizáveis antes de montar as telas.

- [x] Definir tokens de tema Tailwind (cores, tipografia, espaçamento) inspirados em HubSpot, Pipedrive e DataCrazy
- [x] Instalar componentes shadcn/ui necessários (button, input, card, dialog, dropdown-menu, table, badge, avatar, select, tabs, sheet, sonner para toasts, label)
- [x] Criar componente `EmptyState` reutilizável (ícone, mensagem e botão de ação)
- [x] Criar página de showcase em `/ui-kit` para validar tokens e componentes

**Commit final:** `feat: design system e componentes base de UI`

---

## M2 — Landing Page

**Branch:** `feature/landing-page`

**Objetivo:** página pública de apresentação do CRM Iniciante.

- [ ] Seção Hero
- [ ] Seção Funcionalidades
- [ ] Seção Planos e preços (Free vs Pro)
- [ ] Seção CTA
- [ ] Footer
- [ ] Responsividade mobile e desktop

**Commit final:** `feat: landing page pública do CRM Iniciante`

---

## M3 — Telas de Autenticação (UI)

**Branch:** `feature/auth-ui`

**Objetivo:** interfaces de acesso ao produto, ainda sem integração real.

- [x] Layout do route group `(auth)`
- [x] Página de login (`/login`)
- [x] Página de cadastro (`/cadastro`)
- [x] Página de aceitar convite para um workspace (`/convite/[token]`)
- [x] Estados de erro e carregamento (visuais, com mock)

**Commit final:** `feat: telas de login, cadastro e convite (UI)`

---

## M4 — Shell da Área Logada

**Branch:** `feature/dashboard-shell`

**Ordem:** feito antes do M2 e do M3, para acompanhar a aula 2.1 (Design System e App Shell).

**Objetivo:** esqueleto comum a todas as telas internas e base de dados mock.

- [x] Layout do route group `(dashboard)`
- [x] Sidebar com navegação (Dashboard, Leads, Kanban, Configurações)
- [x] Dropdown de troca de workspace na sidebar (mock)
- [x] Avatar e menu do usuário logado (mock)
- [x] Tipos de domínio (lead, negócio, atividade, workspace, membro) e dados mock centralizados em um só lugar, para facilitar a troca pelo backend
- [x] Barra superior e menu hambúrguer no celular
- [x] Dark mode como tema padrão
- [x] Componente `PageHeader` (título, descrição e ações) para as próximas telas

**Commit final:** `feat: shell da área logada com sidebar e dados mock`

---

## M5 — Onboarding do Usuário (UI)

**Branch:** `feature/onboarding-ui`

**Objetivo:** primeira experiência após o cadastro, na versão simples definida no PRD.

- [x] Tela de boas-vindas com criação do primeiro workspace (nome da empresa) (`/onboarding`)
- [ ] Estados vazios com mensagem e botão de ação (leads, Kanban, dashboard)

**Commit final:** `feat: onboarding com criação de workspace e estados vazios (UI)`

---

## M6 — Leads e Contatos (UI)

**Branch:** `feature/leads-ui`

**Objetivo:** telas de gestão de leads com dados mock.

- [x] Listagem de leads com busca e filtros (status, responsável, data) (`/leads`)
- [x] Formulário de cadastro e edição (nome, e-mail, telefone, empresa, cargo, status), com exclusão
- [x] Página de detalhe do lead com perfil completo (`/leads/[id]`)
- [x] Área reservada para a timeline de atividades (já exibe atividades fictícias, só leitura)

**Commit final:** `feat: telas de listagem, cadastro e detalhe de leads (UI)`

---

## M7 — Pipeline Kanban (UI)

**Branch:** `feature/kanban-ui`

**Objetivo:** board visual do funil de vendas, interativo, ainda sem persistência.

- [x] Instalar `@dnd-kit/core`, `@dnd-kit/sortable` e `@dnd-kit/utilities`
- [x] Colunas por etapa: Novo Lead, Contato Realizado, Proposta Enviada, Negociação, Fechado Ganho, Fechado Perdido (com contagem e valor total em R$ por coluna)
- [x] Cards de negócio (título, valor estimado, lead vinculado, responsável, prazo)
- [x] Arrastar e soltar entre colunas com @dnd-kit (estado local; mouse, toque e teclado)
- [x] Modal de criação e edição de negócio, com exclusão confirmada
- [x] Responsividade do board (rolagem horizontal no mobile)
- [x] Identidade visual v2 aplicada ao app, conforme [pipeflow-brand-guide-v2.md](pipeflow-brand-guide-v2.md): tokens de cor, fontes (Syne, DM Sans e IBM Plex Mono), logo e componentes
- [x] Tema claro e escuro à escolha do usuário (seletor no cabeçalho, via next-themes; escuro continua o padrão)

**Commit final:** `feat: pipeline kanban com drag-and-drop (UI)`

---

## M8 — Registro de Atividades (UI)

**Branch:** `feature/activities-ui`

**Objetivo:** timeline e registro de interações com o lead.

- [ ] Componente de timeline cronológica
- [ ] Formulário de nova atividade (ligação, e-mail, reunião, nota) com autor, descrição e data
- [ ] Timeline integrada na página de detalhe do lead

**Commit final:** `feat: registro e timeline de atividades (UI)`

---

## M9 — Dashboard de Métricas (UI)

**Branch:** `feature/metrics-ui`

**Objetivo:** visão consolidada de vendas com dados mock.

- [ ] Cards: total de leads, negócios abertos, valor total do pipeline, taxa de conversão
- [ ] Gráfico de funil de vendas com Recharts
- [ ] Lista de negócios do usuário logado com prazo próximo

**Commit final:** `feat: dashboard de métricas e gráfico de funil (UI)`

---

## M10 — Configurações do Workspace (UI)

**Branch:** `feature/settings-ui`

**Objetivo:** telas de gestão do time e do plano.

- [ ] Lista de membros com papel (Admin / Membro)
- [ ] Convidar colaborador por e-mail e reenviar convite pendente
- [ ] Página de plano: Free vs Pro, uso atual dos limites (colaboradores e leads) e botão de upgrade
- [ ] Botão de gerenciar assinatura (para o Customer Portal)
- [ ] Opções restritas a Admin ocultas para Membro

**Commit final:** `feat: configurações de membros, convites e plano (UI)`

---

# Fase 2 — Backend

## M11 — Setup do Supabase

**Branch:** `backend/supabase-setup`

**Objetivo:** preparar a infraestrutura de dados real.

- [ ] Conectar o projeto já criado no Supabase e preencher o `.env.local`
- [ ] Configurar clients (server e browser) em `lib/supabase`
- [ ] Modelar schema: `workspaces`, `profiles`, `members`, `invites`, `leads`, `deals`, `activities` e plano/assinatura do workspace
- [ ] Ativar RLS em todas as tabelas com policies por `workspace_id`

**Commit final:** `feat: setup do supabase e schema inicial do banco`

---

## M12 — Autenticação Real

**Branch:** `backend/auth`

**Objetivo:** conectar as telas de login e cadastro ao Supabase Auth.

- [ ] Login e cadastro com Supabase Auth
- [ ] Proteção das rotas do `(dashboard)`
- [ ] Sessão persistente e logout
- [ ] Redirecionamentos pós-login (onboarding no primeiro acesso) e pós-logout

**Commit final:** `feat: autenticação real com supabase auth`

---

## M13 — Workspaces, Onboarding e Convites

**Branch:** `backend/workspaces`

**Objetivo:** habilitar multiempresa e colaboração.

- [ ] Criação do workspace no onboarding (usuário vira Admin)
- [ ] Troca de workspace ativo pelo dropdown da sidebar
- [ ] Convite de colaboradores por e-mail via Resend, com reenvio
- [ ] Aceitar convite e entrar no workspace
- [ ] Papéis Admin / Membro aplicados nas policies e checados no servidor
- [ ] Limite do plano Free validado no backend (até 2 colaboradores)

**Commit final:** `feat: multiempresa com workspaces, convites e papéis`

---

## M14 — Leads e Contatos (Backend)

**Branch:** `backend/leads`

**Objetivo:** persistir e consultar leads reais.

- [ ] CRUD de leads conectado ao Supabase
- [ ] Busca e filtros no servidor
- [ ] Limite do plano Free validado no backend (até 50 leads)

**Commit final:** `feat: persistência real de leads e contatos`

---

## M15 — Pipeline Kanban (Backend)

**Branch:** `backend/kanban`

**Objetivo:** persistir negócios e mudanças de etapa.

- [ ] CRUD de negócios vinculados a lead e responsável
- [ ] Persistência da etapa ao mover o card
- [ ] Atualização otimista da interface, com reversão em caso de erro

**Commit final:** `feat: persistência real do pipeline kanban`

---

## M16 — Atividades (Backend)

**Branch:** `backend/activities`

**Objetivo:** persistir o histórico de interações do lead.

- [ ] CRUD de atividades vinculadas ao lead, com autor
- [ ] Timeline com dados reais, em ordem cronológica

**Commit final:** `feat: persistência real de atividades e timeline`

---

## M17 — Dashboard de Métricas (Backend)

**Branch:** `backend/metrics`

**Objetivo:** substituir os dados mock por métricas reais.

- [ ] Consultas agregadas: total de leads, negócios abertos, valor do pipeline, taxa de conversão
- [ ] Gráfico de funil com dados reais
- [ ] Negócios do usuário logado com prazo próximo

**Commit final:** `feat: métricas e funil de vendas com dados reais`

---

## M18 — Monetização com Stripe

**Branch:** `backend/stripe`

**Objetivo:** habilitar o plano Pro e a cobrança recorrente (modo teste).

- [ ] Produto e preço do plano Pro (R$49/mês) no Stripe
- [ ] Stripe Checkout para upgrade Free → Pro
- [ ] Webhook para ativar e desativar o plano automaticamente
- [ ] Customer Portal para gerenciamento da assinatura
- [ ] Limites liberados no plano Pro e revalidados no backend

**Commit final:** `feat: monetização com stripe checkout e webhooks`

---

# Fase 3 — Deploy

## M19 — Deploy e Produção

**Branch:** `chore/deploy-production`

**Objetivo:** publicar o produto em produção.

- [ ] Criar projeto na Vercel conectado ao repositório do GitHub
- [ ] Configurar variáveis de ambiente na Vercel (Supabase, Stripe, Resend, URL do app)
- [ ] Configurar URLs de redirecionamento do Supabase Auth para o domínio de produção
- [ ] Configurar webhook do Stripe apontando para produção
- [ ] Verificar domínio de envio no Resend (o remetente de teste só envia para o e-mail do dono da conta)
- [ ] Configurar domínio próprio (se aplicável)
- [ ] Teste ponta a ponta em produção: cadastro → workspace → convite → lead → Kanban → atividade → dashboard → upgrade Pro

**Commit final:** `chore: deploy de produção e configuração final`

---

# Pós-lançamento (a definir)

- **Integrações (API):** escopo ainda não definido no PRD.
- **Onboarding avançado:** tour guiado e checklist de primeiros passos.
