# 🐰 CodeUsagi — Live Demo Guide

This folder (`dummy/`) contains all the resources, mock code, and interactive runners you need to demonstrate **CodeUsagi** to evaluators, professors, or clients.

---

## 📁 What is in this Folder?

1. **`sample-code-with-bugs.ts`**
   - A sample TypeScript controller that intentionally contains common code smells and critical security vulnerabilities:
     - 🚨 **SQL Injection** (`SELECT ... WHERE name LIKE '%" + query + "%'`)
     - 🚨 **Hardcoded Secrets** (JWT Secret & Stripe Secret)
     - ⚠️ **Remote Code Execution (RCE)** via unsafe `eval()`
     - ⚠️ **IDOR & Unhandled Promise Rejection** (missing authorization & try/catch)

2. **`run-demo.ts`**
   - A standalone interactive terminal demo runner.
   - Feeds the sample code to CodeUsagi's review engine.
   - Shows:
     - 📋 High-level Pull Request Summary & Walkthrough table
     - 🔍 Line-by-line review comments with exact file paths and line numbers
     - 💬 Autonomous `@codeusagi` interactive chat fix generation (asking for a parameterized SQL fix)

3. **`simulate-webhook.sh` & `webhook-payload.json`**
   - Simulates a real incoming GitHub Webhook event payload sent to `http://localhost:3000/api/github/webhook`.

---

## 🚀 How to Run the Demo

### Option 1: Quick Interactive Terminal Demo (Fastest & Most Reliable)

Run this single command from the project root:

```bash
npx tsx dummy/run-demo.ts
```

**What you will see:**
1. CodeUsagi accepts an incoming Pull Request (`acme-corp/backend-api #42`).
2. Performs AI code analysis on `sample-code-with-bugs.ts`.
3. Prints the **PR Summary**, **Walkthrough**, and **Line-by-line security findings**.
4. Simulates a developer asking:
   > *"@codeusagi can you fix the SQL injection vulnerability in handleSearchUser using parameterized queries?"*
5. CodeUsagi generates a clean, secure code refactor in real-time.

---

### Option 2: Web UI Presentation

1. Start your local server (if not already running):
   ```bash
   npm run dev
   ```
2. Open your browser to [http://localhost:3000](http://localhost:3000).
3. Showcase the following sections:
   - **Hero Section**: Landing animations, dark/light theme toggle.
   - **Interactive Playground**: Scroll down to `#playground` to show the simulated workflow:
     - Scanning code diffs
     - Generating automated PR review comments
     - Autonomous bot fix creation
   - **Features & Performance Comparison**: Show how CodeUsagi compares to traditional static analyzers.

---

### Option 3: Simulate GitHub Webhook Event

With your dev server running (`npm run dev`), open a second terminal and run:

```bash
bash dummy/simulate-webhook.sh
```

Watch the Next.js server terminal logs to see CodeUsagi receive, log, and process the GitHub webhook event payload in real-time.
