# BNZN.dev

Portfolio with a Build / Verify lens: the same projects shown as dev work or as QA work.

## Run
    npm install
    npm run dev          # http://localhost:3000
    npx playwright install chromium
    npm test             # build + Playwright smoke + axe a11y checks

## Edit content
Projects live in `content/projects.json`. Each project has an optional `verify` line; leave it empty until you have a real QA detail to show. A test fails the build if placeholder text ships.

## Deploy
Push to GitHub, import the repo in Vercel. CI (`.github/workflows/ci.yml`) runs type-check and tests on every push.
