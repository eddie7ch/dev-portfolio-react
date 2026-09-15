# dev-portfolio-react

A solo full-stack project: **React + TypeScript** frontend and an **Express + TypeScript** backend that fetches my public GitHub repos and renders them as a live portfolio dashboard, with optional AI-generated (Anthropic Claude) taglines per project.

Built to demonstrate real, hands-on React/TypeScript frontend experience alongside a typed Node.js backend, end-to-end and solo-owned.

**Live:** https://eddie7ch.github.io/dev-portfolio-react/ (frontend, GitHub Pages). The backend API's Cloud Run deployment is currently offline, so the live page will show a fetch error until it's redeployed — see [Deploy](#deploy) below to run it yourself.

## Structure

- `client/`: Vite + React + TypeScript SPA
- `server/`: Express + TypeScript API (`GET /api/repos`, `GET /health`)

## Run locally

```powershell
# Terminal 1 - backend
cd server
npm install
copy .env.example .env
npm run dev

# Terminal 2 - frontend
cd client
npm install
copy .env.example .env
npm run dev
```

Frontend runs at http://localhost:5173, backend at http://localhost:3001.

## Deploy

- `server/`: deployed to **Google Cloud Run** via `gcloud run deploy --source .` (builds the `Dockerfile` with Cloud Build, no local Docker needed). Set `GITHUB_USERNAME` and optionally `ANTHROPIC_API_KEY` as env vars/secrets on the service.
- `client/`: built with `GITHUB_PAGES=true npm run build` (sets the `/dev-portfolio-react/` base path), then published to the `gh-pages` branch with `npm run deploy`. Set `VITE_API_BASE` to the deployed backend URL before building.
