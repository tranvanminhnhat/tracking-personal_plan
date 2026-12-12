# Life Tracker — 25/5
Vietnamese personal tracker for the five priorities and 168-day roadmap described in the original TXT plan.
## Run locally
1. Install Node.js 20.19+ or 22.12+ and npm.
2. Run npm install and npm run dev.
3. Local mode stores the journal in this browser local storage.
4. For cloud sign-in, configure email/password in Supabase Auth, copy .env.example to .env.local, and set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.
5. Review and apply the SQL migration using the Supabase SQL editor or CLI after explicitly choosing the target project. The app never runs migrations.
## Commands
- npm test
- npm run typecheck
- npm run lint
- npm run build
- npx playwright install chromium
- npx playwright test
## Privacy and synchronization
The SQL migration enables owner-only RLS for the JSONB tracker row. Local mode is a per-browser draft and does not synchronize between devices. Cloud persistence must be configured before cross-device sync is available. No credentials are committed.
# tracking-personal_plan
