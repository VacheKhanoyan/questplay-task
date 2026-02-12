# Questplay Task — Setup & Run Guide

This repository contains a small fullstack application:

- **`lobby-server`** → NestJS backend (serves API + reads static JSON)
- **`lobby-client`** → Next.js frontend (casino lobby UI)

The backend **does NOT use a database**.  
It simply reads static JSON files from the `/data` folder and sends them to the client.

---

## 🔗 Live Demo

You can view the deployed application here:

👉 https://questplay-task-git-main-vache-khanoyans-projects.vercel.app/

# ✅ Requirements

Install the following before running the project:

- **Node.js v20+**
- **npm** (comes with Node)

Check versions:

```bash
node -v
npm -v
```

▶️ How to Run the Project
```bash
npm install
npm run dev
```

📁 Project Structure

```bash
lobby-client/
│
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── api/
│   │   │   └── games/
│   │   │       └── route.ts         # Server API (reads JSON data)
│   │   │
│   │   ├── globals.css              # Global styles (Tailwind)
│   │   ├── layout.tsx               # Root layout
│   │   └── page.tsx                 # Main page
│   │
│   ├── components/
│   │   └── games/                   # Feature-based components
│   │       ├── FiltersBar/          # Filtering UI (provider, sort, etc.)
│   │       ├── GameGrid/            # Grid, modal, cards, tests
│   │       ├── Footer.tsx
│   │       ├── Header.tsx
│   │       ├── HomePage.tsx
│   │       └── Layout.tsx
│   │
│   ├── constants/
│   │   └── games.ts                 # Static UI constants (providers, etc.)
│   │
│   ├── data/
│   │   └── games.json               # Static dataset
│   │
│   ├── hooks/
│   │   └── games/
│   │       └── useGames.ts          # React Query data hook
│   │
│   ├── services/
│   │   └── games.service.ts         # Client API layer (fetch wrapper)
│   │
│   └── types/
│       └── ...                      # Shared TypeScript types
│
├── public/                          # Static assets
├── .env                             # Environment variables (if needed)
├── package.json
└── README.md
```