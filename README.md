<div align="center">

<img src="public/cave-hero.jpg" alt="CodeUsagi Banner" width="100%" style="border-radius:12px"/>

# 🐰 CodeUsagi

### AI-Powered GitHub Code Review Assistant

**CodeUsagi** automatically reviews Pull Requests line-by-line using Google Gemini, posts inline comments on GitHub, responds to `@codeusagi` mentions, and autonomously raises bug-fix Pull Requests — all without leaving your GitHub workflow.

[![Next.js](https://img.shields.io/badge/Next.js-16.2.2-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![Prisma](https://img.shields.io/badge/Prisma-6.x-2D3748?logo=prisma)](https://prisma.io)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-336791?logo=postgresql)](https://postgresql.org)
[![Google Gemini](https://img.shields.io/badge/Gemini-2.5_Flash-4285F4?logo=google)](https://ai.google.dev)

</div>

---

## ✨ Features

| Feature | Description |
|:--|:--|
| 🔍 **Automated PR Reviews** | Triggered on every `pull_request` event — reviews each file diff line-by-line and posts inline GitHub comments |
| 💬 **Interactive Review Threads** | Tag `@codeusagi` in any PR comment or review thread to get a context-aware AI reply |
| 🛠️ **Autonomous Bug Fixing** | Comment `@codeusagi fix this and raise a PR` on any issue — CodeUsagi writes the fix, creates a branch, and opens a Pull Request automatically |
| 📊 **Review Dashboard** | Web UI to manage monitored repositories, browse PRs, view AI summaries and inline review comments with chat history |
| 🎛️ **Customizable Review Style** | Configure per-repo **Tone** (Supportive / Moderate / Critical) and **Strictness** (Lenient / Moderate / Strict) |
| 🔌 **Offline Fallback** | Built-in rule-based review engine activates when the Gemini API is unavailable — zero downtime |

---

## 🎬 How It Works

```
GitHub PR Opened / @codeusagi Mentioned
              │
              ▼
  POST /api/github/webhook
              │
    ┌─────────┴──────────┐
    │                    │
    ▼                    ▼
PR Review           @codeusagi Chat / Fix
(Gemini 2.5 Flash)  (Gemini 2.5 Flash)
    │                    │
    ▼                    ▼
Inline GitHub       Create Branch
Comments Posted     Commit Fix Files
                    Open New PR on GitHub
```

---

## 🛠️ Tech Stack

### Frontend
- **[Next.js 16](https://nextjs.org)** (App Router, Server Components, Server Actions)
- **[React 19](https://react.dev)** with `use client` / `use server` split
- **[Tailwind CSS v4](https://tailwindcss.com)** — utility-first styling
- **[Radix UI](https://radix-ui.com)** & **[Base UI](https://base-ui.com)** — accessible primitives
- **[Lucide React](https://lucide.dev)** — icons
- **[Recharts](https://recharts.org)** & **React Activity Calendar** — dashboard charts
- **[Sonner](https://sonner.emilkowal.ski)** — toast notifications

### Backend & Database
- **[Prisma ORM 6](https://prisma.io)** — type-safe PostgreSQL queries
- **[PostgreSQL 14+](https://postgresql.org)** — relational database
- **[Better-Auth](https://better-auth.com)** — GitHub OAuth 2.0 authentication
- **[Octokit](https://github.com/octokit/octokit.js)** — GitHub REST API (PRs, comments, branches, webhooks)

### AI
- **[Google Gemini 2.5 Flash](https://ai.google.dev)** — structured JSON code reviews, chat replies, autonomous code generation

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v18+`
- PostgreSQL `v14+`
- A GitHub OAuth App
- A Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/Prashant6743/CAPSTONE_PROJECT.git
cd CAPSTONE_PROJECT
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# PostgreSQL
DATABASE_URL="postgresql://<user>@localhost:5432/codeusagi?schema=public"

# Better-Auth
BETTER_AUTH_SECRET="<run: openssl rand -base64 32>"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# GitHub OAuth App (https://github.com/settings/developers)
# Callback URL: http://localhost:3000/api/auth/callback/github
GITHUB_CLIENT_ID="your_github_client_id"
GITHUB_CLIENT_SECRET="your_github_client_secret"

# Google Gemini (https://aistudio.google.com/app/apikey)
GEMINI_API_KEY="your_gemini_api_key"
```

### 4. Set Up the Database

```bash
# Create the database
createdb codeusagi

# Push Prisma schema (creates all tables)
npx prisma db push
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔗 GitHub Webhook Setup

To enable real-time PR review automation:

1. Expose your local server with a tunnel (e.g. [Pinggy](https://pinggy.io)):
   ```bash
   ssh -p 443 -R0:localhost:3000 a.pinggy.io
   ```

2. Go to your GitHub repo → **Settings → Webhooks → Add webhook**:
   - **Payload URL**: `https://<your-tunnel-url>/api/github/webhook`
   - **Content type**: `application/json`
   - **Events**: Pull requests, Issue comments, Pull request review comments

3. Sign in to CodeUsagi at [http://localhost:3000](http://localhost:3000), go to **Dashboard**, and toggle the repository to **Active (Monitored)**.

---

## 🧪 Demo

A demo suite is included in the `dummy/` folder:

### Quick Terminal Demo
```bash
npx tsx dummy/run-demo.ts
```
Simulates a full PR review cycle — feeds buggy TypeScript code to CodeUsagi, generates a security review with line-by-line findings, and demonstrates `@codeusagi` autonomous fix generation.

### Simulate a GitHub Webhook
```bash
bash dummy/simulate-webhook.sh
```
Sends a real PR webhook payload to your local server and shows the event handling in real-time.

See [`dummy/README.md`](dummy/README.md) for the full demo guide.

---

## 📁 Project Structure

```
├── app/
│   ├── page.tsx                          # Landing page
│   ├── layout.tsx                        # Root layout
│   ├── globals.css                       # Tailwind v4 global styles
│   ├── dashboard/                        # Protected dashboard
│   │   ├── page.tsx                      # Repo management
│   │   ├── components/DashboardClient.tsx
│   │   └── repos/[owner]/[name]/
│   │       └── pulls/[number]/           # PR detail view with AI comments
│   └── api/
│       ├── auth/[...better-auth]/        # OAuth handler
│       ├── github/sync-repos/            # GitHub repo sync
│       └── github/webhook/              # GitHub webhook receiver
├── lib/
│   ├── ai-review.ts                      # Gemini AI review + fallback engine
│   ├── auth.ts                           # Better-Auth server config
│   ├── auth-client.ts                    # Better-Auth client hooks
│   └── prisma.ts                         # Prisma client singleton
├── module/
│   ├── auth/utils/auth-utils.ts          # Session & GitHub token helpers
│   ├── github/lib/github.ts              # Octokit wrapper (all GitHub API calls)
│   └── repository/actions/              # Server actions
├── prisma/
│   └── schema.prisma                     # Database schema
├── dummy/                                # Demo scripts & mock data
│   ├── run-demo.ts                       # Interactive terminal demo runner
│   ├── sample-code-with-bugs.ts          # Intentionally vulnerable code for demo
│   ├── simulate-webhook.sh               # Webhook simulation script
│   └── README.md                         # Demo guide
├── .env.example                          # Environment variable template
└── Dockerfile                            # Docker / Hugging Face Spaces deployment
```

---

## 🗄️ Database Schema

```
User
 ├── Sessions
 ├── Accounts  (GitHub OAuth tokens)
 └── Repositories  (monitored repos + settings)
       └── PullRequests  (PR summaries)
             └── ReviewComments  (inline comments + chat history)
```

---

## 🐳 Docker Deployment

```bash
docker build -t codeusagi .
docker run -p 7860:7860 --env-file .env codeusagi
```

The Dockerfile is configured for **Hugging Face Spaces** (port `7860`) and uses `bun` for fast builds.

---

## 📄 License

This project is for educational and demonstration purposes as part of a Capstone Project.

---

<div align="center">

Made with 🐰 by **Prashant Kumar**

[GitHub](https://github.com/Prashant6743) · [Repository](https://github.com/Prashant6743/CAPSTONE_PROJECT)

</div>
