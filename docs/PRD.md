# PRD — Arquitetura de Projeto: CRM Iniciante

## 1. Contexto e Problema

Pequenas e médias empresas, freelancers e times de vendas perdem oportunidades de negócio por falta de organização no processo comercial. Leads são gerenciados em planilhas, anotações soltas ou ferramentas genéricas que não oferecem visão clara do funil de vendas.

Não há registro centralizado de interações com clientes, e quando a equipe cresce, os dados ficam espalhados sem controle de acesso por empresa/time.

Soluções como HubSpot e Pipedrive existem, mas são caras ou complexas demais para quem está começando.

## 2. Solução Proposta

Construir o **CRM Iniciante**: uma plataforma SaaS de gestão de clientes e vendas, multi-empresa, com pipeline visual Kanban, gestão completa de leads e negócios, registro de interações e integração de pagamento para monetização.

- CRM completo com cadastro de leads/contatos (nome, e-mail, telefone, empresa, cargo)
- Pipeline Kanban de vendas com arrastar e soltar (drag-and-drop) entre etapas
- Página de detalhe do lead com histórico completo de atividades
- Sistema multi-empresa com convite de colaboradores por e-mail
- Dashboard com métricas de vendas e gráfico de funil
- Monetização via planos de assinatura
- Landing page de apresentação do produto

## 3. Requisitos Funcionais

- Login e autenticação
- Kanban
- Multiusuário
- Multiempresa
- Parte premium (paga)
- Permissões por usuário
- Integrações (API)
- Busca e filtros
- Dashboards (painéis de métricas)
- Onboarding do usuário

### Gestão de Leads e Contatos

- Cadastro completo: nome, e-mail, telefone, empresa, cargo, status
- Listagem com busca e filtros (por status, responsável, data)
- Página de detalhe com perfil completo e timeline de atividades

### Pipeline Kanban de Vendas

**Colunas por etapa:**

- Novo Lead
- Contato Realizado
- Proposta Enviada
- Negociação
- Fechado Ganho
- Fechado Perdido

**Cards de negócios com:**

- Título
- Valor estimado (R$)
- Lead vinculado
- Responsável
- Prazo

Arrastar e soltar entre etapas, com persistência no banco.

### Registro de Atividades

**Tipos:**

- Ligação
- E-mail
- Reunião
- Nota

**Campos:**

- Autor
- Descrição
- Data

Timeline cronológica vinculada ao lead.

### Dashboard de Métricas

**Cards:**

- Total de leads
- Negócios abertos
- Valor total do pipeline
- Taxa de conversão

**Gráfico de funil de vendas (Recharts)**

**Negócios do usuário logado com prazo próximo**

### Multiempresa e Colaboração

- Criar workspaces (cada empresa/time = 1 workspace)
- Convidar colaboradores por e-mail (via Resend)

**Papéis:**

- Admin (acesso total)
- Membro (leads e negócios)

- Alternar entre workspaces pelo menu suspenso (dropdown) na barra lateral
- Isolamento de dados via Row Level Security (RLS) no Supabase

### Monetização (Stripe)

- Plano Free: até 2 colaboradores e 50 leads
- Plano Pro: colaboradores e leads ilimitados (R$49/mês)
- Checkout integrado via Stripe Checkout
- Webhook para ativar/desativar o plano automaticamente
- Customer Portal do Stripe para gerenciamento de assinatura

### Onboarding do Usuário

Versão simples, focada em levar o usuário do cadastro ao primeiro uso real:

- **Boas-vindas e criação do workspace:** logo após o cadastro, o usuário informa o nome da empresa e o primeiro workspace é criado
- **Estados vazios que orientam:** telas sem dados (leads, Kanban, dashboard) mostram uma mensagem e um botão de ação, como "Você ainda não tem leads. Cadastre o primeiro"

Fora do escopo por enquanto: tour guiado e checklist de primeiros passos.

### Landing Page

Página pública de apresentação do CRM Iniciante.

**Seções:**

- Hero
- Funcionalidades
- Planos e preços
- CTA

## 4. Personas de Usuário

### Dono do Negócio / Empreendedor (Admin)

Pequeno empresário que precisa organizar seu processo de vendas. Cria o workspace, convida o time, gerencia planos e possui acesso completo às funcionalidades.

### Vendedor / Colaborador (Membro)

Profissional de vendas que utiliza o CRM no dia a dia. Cadastra leads, move negócios no pipeline e registra atividades. Pode participar de múltiplos workspaces.

### Freelancer / Consultor (Admin Solo)

Profissional independente que atende vários clientes. Utiliza workspaces separados para cada cliente/projeto. Começa no plano Free e faz upgrade conforme cresce.

## 5. Stack Técnica

- **Frontend:** Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + shadcn/ui
- **Backend/API:** Next.js API Routes e Server Components / Server Actions
- **Banco de dados + Auth:** Supabase (PostgreSQL + RLS + Auth)
- **Pagamento:** Stripe (Checkout + webhooks + Customer Portal)
- **E-mail transacional:** Resend
- **Drag-and-drop:** @dnd-kit
- **Gráficos:** Recharts
- **Versionamento:** Git + GitHub
- **Deploy:** Vercel (app) + Supabase (banco)
- **IDE:** Cursor com Claude Code no terminal
- **Linguagem:** TypeScript 5
- **Runtime:** Node.js

## 6. Identidade Visual (Design Language)

Referências: **HubSpot CRM, Pipedrive e DataCrazy.**

### HubSpot CRM

- CRM gratuito mais popular do mercado
- Pipeline visual, gestão de contatos e automações de marketing
- Pontos fortes: ecossistema completo, integrações abundantes
- Pontos fracos: complexo para PMEs e planos caros
- Insight: simplificar a experiência, focando apenas em vendas

### Pipedrive

- CRM focado em vendas com pipeline visual excelente
- Pontos fortes: UX intuitiva e pipeline Kanban referência de mercado
- Pontos fracos: ausência de plano gratuito e recursos avançados caros
- Insight: modelo freemium acessível inspirado no Pipedrive

## 7. Processo

- Dividir o desenvolvimento do app em milestones (etapas) lógicos
- Cada milestone deve ser um incremento entregável
- Priorizar a funcionalidade principal primeiro e depois iterar
- Testar cada etapa antes de passar para a próxima
