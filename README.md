# 📊 Full-Stack SaaS — Data-Driven Insights + Sales Operations

![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-20-green?logo=node.js)
![GraphQL](https://img.shields.io/badge/GraphQL-Apollo-E10098?logo=graphql)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)

A full-stack SaaS platform delivering **data-driven insights for Sales Operations and enterprise teams** — with real-time dashboards, GraphQL API, multi-warehouse data integration, and role-based analytics.

---

## 🏗️ Architecture

```
┌────────────────────────────────────────────────────────┐
│              Next.js 14 Frontend (App Router)           │
│    Dashboard · Charts · Data Tables · Reports           │
└────────────────┬───────────────────────────────────────┘
                 │ GraphQL / REST
┌────────────────▼───────────────────────────────────────┐
│            Node.js + Apollo GraphQL API                 │
│   Auth · Analytics · Sales Ops · Report Engine         │
└──────┬──────────────┬──────────────┬────────────────────┘
       │              │              │
┌──────▼──┐   ┌───────▼──┐   ┌──────▼──────┐
│PostgreSQL│   │BigQuery  │   │ Snowflake   │
│(OLTP)   │   │(Analytics)│   │(Warehouse)  │
└─────────┘   └──────────┘   └─────────────┘
```

---

## ✨ Features

- **Real-Time Dashboards** — Sales metrics, pipeline health, revenue forecasting
- **GraphQL API** — Apollo Server with subscriptions for live updates
- **Multi-Warehouse** — PostgreSQL + BigQuery + Snowflake integration
- **Role-Based Access** — Admin / Manager / Analyst permission levels
- **Report Builder** — Drag-and-drop report generation with export (PDF/CSV)
- **Tableau/PowerBI Embed** — Native dashboard embedding
- **CI/CD Ready** — GitHub Actions, Docker, Kubernetes manifests

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | TypeScript, Next.js 14 (App Router), React 18, Tailwind CSS |
| **UI Components** | shadcn/ui, Recharts, TanStack Table |
| **Backend** | Node.js 20, Apollo GraphQL, Express |
| **Databases** | PostgreSQL, BigQuery, Snowflake, Redis (cache) |
| **ORM** | Prisma |
| **Auth** | NextAuth.js, JWT, OAuth |
| **Infrastructure** | Docker, Kubernetes, GCP, AWS |
| **Analytics** | Tableau Embed SDK, PowerBI REST API |

---

## 📁 Project Structure

```
fullstack-saas-platform/
├── frontend/                  # Next.js 14 App
│   ├── src/
│   │   ├── app/               # App Router pages
│   │   │   ├── (auth)/        # Auth pages
│   │   │   ├── dashboard/     # Dashboard pages
│   │   │   └── reports/       # Reports pages
│   │   ├── components/
│   │   │   ├── ui/            # shadcn/ui components
│   │   │   ├── charts/        # Recharts wrappers
│   │   │   └── dashboard/     # Dashboard widgets
│   │   ├── hooks/             # Custom React hooks
│   │   └── lib/               # Utilities, API client
│   └── package.json
├── backend/                   # Node.js + GraphQL API
│   ├── src/
│   │   ├── graphql/
│   │   │   ├── typedefs/      # GraphQL schema
│   │   │   └── resolvers/     # Resolvers
│   │   ├── services/          # Business logic
│   │   ├── middleware/        # Auth, logging
│   │   └── utils/             # DB clients
│   ├── prisma/                # Database schema & migrations
│   └── package.json
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start

```bash
git clone https://github.com/sarveshpatil838/fullstack-saas-platform.git
cd fullstack-saas-platform
cp .env.example .env
docker-compose up --build
```

- **Frontend**: http://localhost:3000
- **GraphQL Playground**: http://localhost:4000/graphql
- **API Health**: http://localhost:4000/health

---

## 📄 License
MIT License
