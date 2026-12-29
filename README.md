# Diabetes Care

A helpdesk for diabetes patients. Patients ask questions, create tickets and follow their own tickets. Nurses and doctors handle all tickets and reply to patients.

This is an internship practice project. It uses fake data only. AI features will be added in later weeks.

## Tech stack

- React
- TypeScript
- Vite
- React Router
- Express
- Tailwind CSS
- ESLint
- Vitest

## Getting started

Requirements: Node.js 26 and pnpm.

```bash
pnpm install
pnpm dev
```

In a second terminal, start the API server:

```bash
pnpm dev:server
```

Then open http://localhost:5173 in your browser. To check the API, open http://localhost:5173/api/health.

The API server uses port 3000. To change it, copy `.env.example` to `.env` and edit `PORT`, then change the proxy in `vite.config.ts`.

## Scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `pnpm dev`        | Start the app for development                |
| `pnpm dev:server` | Start the API server for development        |
| `pnpm build`      | Check types and build the app for production |
| `pnpm lint`       | Check the code for problems                  |
| `pnpm type-check` | Check types without building the app         |
| `pnpm test`       | Run the unit tests once                      |
| `pnpm preview`    | Preview the production build                 |
