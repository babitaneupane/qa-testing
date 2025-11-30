# Test Plan — Example

Project: QA Testing Practice Repo
Owner: QA Learning Repo

Purpose
-------
Demonstrate a concise, real-world test plan that includes scope, approach, environments, schedule, entry/exit criteria and roles.

Scope
-----
- Validate homepage render and core flows (links, deployment, theming)
- Perform basic accessibility checks and UI tests
- Run end-to-end smoke tests with Playwright

Approach
--------
- Manual tests: exploratory and step-by-step cases stored under `qa/manual_tests`.
- Bug reporting: sample issues live in `qa/bug_reports` with triage notes.
- Automation: Playwright-based E2E tests stored under `qa/automation/playwright/tests`.

Environments
------------
- Local dev: http://localhost:3000
- Staging: staging.example.com (used in sample bug report)

Schedule / Milestones
---------------------
- Sprint length: 2 weeks
- Smoke tests (Playwright) run on every Pull Request
- Manual testing during feature completion and before release candidate

Entry Criteria
--------------
- Application build succeeds (npm run build)
- Feature implementation ready for verification (code complete & PR opened)

Exit Criteria
-------------
- Critical and high priority defects resolved
- Majority of smoke tests pass in CI
- Product Owner signs off on release candidate

Risks / Notes
-------------
- Playwright tests assume the app can be started on port 3000. CI should either deploy a test instance or let Playwright start the dev server.
