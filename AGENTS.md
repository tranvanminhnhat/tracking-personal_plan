# AGENTS.md

## Project overview

Build a private personal tracker for the 24-week plan from 14 December 2026 through 30 May 2027. Use [the original plan](Ke_hoach_5_uu_tien_va_Upwork_24_tuan.txt) as the source of truth and preserve it verbatim. The revised schedule in sections I–VII governs tracking. Section VIII preserves the original 168-day technical roadmap, including its sequence, deliverables, and acceptance criteria. The roadmap's lab exercises belong in `D:\ai-automation-learning`.

## Business requirements

- Support daily entries and a Sunday review for Upwork, relationships, fitness, economics/savings/investing, and English. Track optional TikTok use separately with the plan's 10-minute daily limit. Keep rest and reduced-effort days valid, and evaluate progress by week.
- Track planned and actual dates separately. Use Asia/Saigon calendar dates and Monday–Sunday weeks. Keep the technical lesson sequence stable when a session moves. Use the revised capacity of 9.5 technical hours and 2.5 sales hours per week. Treat 30 May as an assessment date and retain the original schedule as a reference.
- Record lesson ID, progress, deliverables, evidence or commit, and acceptance results. Use the plan's 0–3 self-assessment and require a score of at least 2 plus the lesson's acceptance criteria for completion.
- Track Upwork jobs, proposals, replies, interviews, contracts, deliverables, billable hours, gross and net revenue, and Connects costs. Focus on AI automation, Manual QA, and Playwright testing. Treat 3–5 quality proposals per week as conditional on suitable jobs and USD 2,000/month as a long-term target. Keep outreach manual.
- Record English practice time, applicable phrases and recording evidence, fitness sessions and minutes, spending and savings, a sourced economics note, and optional private social reflections. Treat relationship progress as reflection on the user's actions and learning, with consent respected. Keep financial tracking informational.
- In weekly review, summarize evidence, missed outcomes and causes, changes to carry forward, and three priority outcomes for the next week. Support monthly review of budget, savings rate, and emergency fund.

## Technology stack

- React and TypeScript with Vite for the web app.
- Material UI for components, theme tokens, accessibility, and responsive layouts.
- Supabase for managed PostgreSQL and authentication. Use Realtime only where a feature calls for live updates.
- Playwright for browser testing and Vercel for hosting. Deployment requires an explicit request.

## Skill routing

| Skill | Use it for |
| --- | --- |
| `frontend-design` | Designing or reshaping screens, visual hierarchy, and responsive layouts. Currently available at user scope. |
| `vercel-react-best-practices` | Writing, reviewing, or optimizing React components, rendering, and data fetching. |
| `web-design-guidelines` | Reviewing accessibility, interaction, and interface quality. |
| `supabase` | Supabase Auth, client integration, database operations, Realtime, and troubleshooting. |
| `supabase-postgres-best-practices` | Before changing PostgreSQL schemas, migrations, policies, queries, or indexes. Pair with `supabase`. |
| `playwright` | Browser exploration and UI verification. On Windows, use Git Bash for the wrapper under `.agents/skills/playwright/scripts/`. Use Playwright Test for repository E2E specs. |
| `vercel-deploy` | Explicit deployment requests. Use preview by default and production only on explicit request. |
| `systematic-debugging` | Investigating unexpected behavior before proposing fixes. |
| `test-driven-development` | Features and bug fixes. Establish a failing behavior check before implementing the change. |
| `verification-before-completion` | Running fresh checks and reading their results before reporting completion. |

## Coding conventions

- Use strict TypeScript, explicit domain types, and validation at input boundaries. Keep date, week, and KPI calculations separate from rendering. Represent money with exact values and an explicit currency.
- Organize code by feature. Reuse Material UI components and theme tokens. Preserve keyboard navigation, accessible names, visible focus, and responsive layouts. Provide loading, empty, error, and success feedback where applicable.
- Use clear names, small changes, repository-relative paths, and Windows-compatible project commands. Keep package scripts and the dependency lockfile in version control.

## Database and security

- Use versioned Supabase migrations and synthetic seed data. Preserve existing records when evolving schemas. Enforce foreign keys, uniqueness, and value constraints where appropriate. Add indexes for actual access patterns.
- Keep personal, finance, and client records private by default. Use Supabase Auth and owner-scoped row-level security on every exposed user table. Verify `USING` and `WITH CHECK` for writes and test cross-account isolation. Use private Storage and ownership policies if evidence uploads are added. Apply the same authorization rules to any Realtime subscriptions.
- Vite client variables may contain the Supabase URL and publishable key. Keep privileged keys server-side. Keep secrets, auth state, customer data, and personal records out of Git, logs, screenshots, and test artifacts. Document placeholder variables in `.env.example` when setup is introduced.
- Use local or isolated test environments and synthetic records. Mock paid or external integrations by default. Obtain explicit authorization for actions that contact customers or change a live system.

## Testing requirements

- Run unit tests for week boundaries, rescheduled lessons, completion criteria, and KPI and currency calculations. Cover missing entries, invalid inputs, and data that predates a change.
- Apply migrations to a clean test database and cover anonymous access, owner access, and cross-account denials for reads and writes. Use synthetic fixtures.
- Use Playwright for sign-in, daily entry creation and editing, weekly review, and critical responsive and keyboard flows. Prefer accessible locators, isolated data, and condition-based waits. Capture sanitized traces for failures and include regression coverage for fixed defects.
- Run the repository's lint, type-check, test, and production build commands once configured. Report skips and failures with evidence.

## Definition of done

- Requested behavior meets its acceptance criteria through the normal user flow and preserves existing data and access controls.
- Relevant tests and checks were run against the current changes, and their results support the completion claim.
- Migrations and setup documentation accompany changes that require them. Any remaining limits or skipped verification are recorded.
- The original plan is preserved. Publishing and deployment remain subject to explicit authorization.
