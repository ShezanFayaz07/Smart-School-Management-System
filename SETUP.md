# Setup Guide

Practical setup for the team. Project documentation (architecture, API, database) will be written separately once the build is complete.

## 1. Prerequisites

| Tool | Version | Notes |
| --- | --- | --- |
| Node.js | 20 LTS or newer | `nvm` recommended |
| npm | 10+ | ships with Node |
| Git | latest | |
| Docker | latest | needed later, not required yet |
| VS Code | latest | recommended |

## 2. Get the code

```bash
git clone https://github.com/ShezanFayaz07/Smart-School-Management-System.git
cd Smart-School-Management-System
```

## 3. Branch workflow

- `main` is the shared branch. Do not push to it directly.
- One task = one short-lived branch.

```bash
git switch main
git pull --ff-only
git switch -c feat/<area>-<short-name>
```

Examples: `feat/backend-auth`, `feat/frontend-login`, `fix/fees-total`.

Commit messages:

```text
feat(auth): add login endpoint
fix(fees): correct pending amount
chore(docker): add postgres service
```

Push the branch and open a Pull Request into `main`. Do not merge your own PR unless the lead asks.

## 4. Environment variables

- Copy the example file before running anything:

```bash
cp .env.example .env
```

- `.env` is ignored by git. Never commit real secrets.
- Ask the lead for shared development values.

## 5. Running the project

The app skeleton is not created yet. This section will be updated in the scaffold PR.

Expected layout:

```text
apps/frontend   Next.js  -> http://localhost:3000
apps/backend    NestJS   -> http://localhost:3001
```

Once scaffolded:

```bash
npm install
npm run dev
```

With Docker (later):

```bash
docker compose up -d
```

## 6. Before you push

```bash
git status
git add <specific-files>
git commit -m "type(scope): message"
git push -u origin <branch>
```

Never commit `node_modules`, `.next`, `dist`, `.env`, logs, or editor folders.

## 7. Who to ask

- Branch, PR, and access issues: Shezan (lead)
- Docker and database setup: backend owner (to be confirmed)
