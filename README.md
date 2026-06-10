# Nexus Dashboard

A production-grade SaaS admin dashboard built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **React 18** + **TypeScript**
- **Tailwind CSS v3** — utility-first styling
- **React Router v6** — client-side routing
- **Recharts** — responsive charts
- **Zustand** — lightweight global state
- **Lucide React** — icon library
- **Vite** — fast build tool

## Features

- Dark / light mode (persisted to localStorage)
- Collapsible sidebar navigation
- Revenue bar + line combo chart with range filters (6M / 1Y)
- Traffic sources donut chart
- Filterable customer data table
- Customer detail modal
- Orders, Invoices, Analytics, Settings pages
- Fully responsive layout

## Pages

| Route | Description |
|-------|-------------|
| `/` | Main dashboard overview |
| `/analytics` | Revenue + traffic analytics |
| `/customers` | Full customer list with search |
| `/orders` | Recent orders table |
| `/invoices` | Invoice management |
| `/settings` | Profile & appearance settings |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deploy to Vercel

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Deploy — zero config needed

## Project Structure

```
src/
├── components/
│   ├── ui/          # Reusable primitives (Button, Card, Badge, Modal...)
│   ├── charts/      # Recharts wrappers
│   ├── layout/      # AppLayout, Sidebar, Topbar
│   └── dashboard/   # Dashboard-specific components
├── pages/           # One file per route
├── store/           # Zustand stores
├── hooks/           # Custom React hooks
├── types/           # TypeScript interfaces
├── data/            # Mock data (replace with API)
└── utils/           # Helper functions
```

---

Built as a portfolio project to demonstrate senior frontend development skills.
