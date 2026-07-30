# dev-portfolio-react

A solo full-stack project: **React + TypeScript** frontend and an **Express + TypeScript** backend that fetches my public GitHub repos and renders them as a live portfolio dashboard, with optional AI-generated (Anthropic Claude) taglines per project.

Built to demonstrate real, hands-on React/TypeScript frontend experience alongside a typed Node.js backend — end-to-end, solo-owned.

## Structure

- `client/` — Vite + React + TypeScript SPA
- `server/` — Express + TypeScript API (`GET /api/repos`, `GET /healthz`)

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

- `server/`: containerize with a simple `node:22-slim` Dockerfile and deploy to any Node host (Cloud Run, Railway, Render).
- `client/`: `npm run build` produces static files in `client/dist/` — deployable to GitHub Pages, Vercel, or Netlify. Set `VITE_API_BASE` to the deployed backend URL before building.
