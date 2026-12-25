# Diabetes Care

## Project

- Read `docs/PROJECT.md` before planning any feature.
- The app is for diabetes patients. The AI must never diagnose or suggest medicine doses.
- Uses fake data only. Never add real customer data.
- Stack: React, TypeScript, Vite, ESLint, Vitest. Do not add other technologies without asking.

## Commands

- `pnpm dev`: start the development server
- `pnpm build`: check types and build for production
- `pnpm lint`: run ESLint
- `pnpm type-check`: check types only
- `pnpm test`: run unit tests with Vitest
- `pnpm preview`: preview the production build

## Code style

- Write all code in TypeScript. Do not use `any`.
- Use union types instead of `enum`, e.g. `type TicketStatus = 'open' | 'closed'`.
- Keep components small and give them clear, meaningful names.
- In code, a patient is always `customer` (role) and `customerId`. Do not use `patient`.

## Git

- One branch and one pull request per issue.
- Branch names: `feat/...`, `fix/...` or `chore/...`.
- Pull request descriptions must include `Closes #<issue-number>`.

## Security

- Never put API keys or passwords in code, prompts or commits.

## Workflow

1. Make a plan before changing code.
2. Run `pnpm lint`, `pnpm type-check`, `pnpm test` and `pnpm build` before saying the work is done.
3. Ask me before every commit or push.
