# Diabetes Care

A helpdesk web app for diabetes patients. Customers ask questions and create tickets. Staff (nurses and doctors) handle the tickets.

## Before you start

- Read `docs/PROJECT.md` before planning any feature.
- Work only on the current issue. Do not build features from later milestones.
- Read `PROGRESS.md`, if it exists, to see the current state and past decisions.
- If an issue, `docs/PROJECT.md`, `docs/TRAINING_PLAN.md` (if it exists) and this file disagree, stop and ask me, unless `docs/PROJECT.md` already records the decision.

## Business rules

These rules must never be broken, in the UI, the API or the AI.

- The AI never diagnoses and never suggests medicine doses. It offers to pass these questions to staff.
- Never create a ticket from the chat without the customer's confirmation.
- Never send an AI-drafted reply without staff approval.
- A customer can only see their own tickets, messages and health logs.
- Use fake data only. Never add real patient data.

## Stack

- Current: React, TypeScript, Vite, React Router (declarative mode), Tailwind CSS, Express, SQLite (built-in `node:sqlite`), Zod, tsx, ESLint, Vitest.
- Ask me before adding any dependency.
- When a dependency is added or removed, update this section in the same branch.

## Commands

- `pnpm dev`: start the development server
- `pnpm dev:server`: start the API server
- `pnpm db:seed`: create the SQLite database and add the mock data
- `pnpm lint`: run ESLint
- `pnpm type-check`: check types only
- `pnpm test`: run unit tests once with Vitest
- `pnpm build`: check types and build for production
- `pnpm preview`: preview the production build

## Code style

- Write all code in TypeScript.
- Do not use `any`. Use `unknown` and narrow it when the type is not known.
- Use union types instead of `enum`, e.g. `type TicketStatus = 'open' | 'in_progress' | 'resolved'`.
- Give each component one clear purpose and a meaningful name.
- Put logic such as filtering in pure functions, with unit tests.
- In code, a patient is always `customer` (role) and `customerId`. Do not use `patient`.

## Security

- Never put API keys or passwords in code, prompts or commits.
- Keep secrets in `.env`. Never commit `.env` files.

## Workflow

1. **Plan:** state the goal, the files to change, the edge cases and how to verify the result. Wait for my approval before editing.
2. **Branch:** use one branch per issue, named `feat/...`, `fix/...` or `chore/...`.
3. **Code:** make the smallest change that solves the issue. Do not refactor unrelated code.
4. **Verify:** run `pnpm lint`, `pnpm type-check`, `pnpm test` and `pnpm build`. If one fails, fix the cause. Never skip or delete a test to make it pass.
5. **Explain:** tell me what changed, why, and the results of the checks. If a check was not run, say so. I am learning: explain new concepts in simple Vietnamese, then ask me one question about the change.
6. **Commit and push:** ask me before every commit and every push.
7. **Pull request:** open one per issue, with `Closes #<issue-number>` in the description.
