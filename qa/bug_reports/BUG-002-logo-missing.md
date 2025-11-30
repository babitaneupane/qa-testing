# BUG-002 — Missing Vercel logo on homepage

Severity: Low
Status: Resolved (Wontfix)
Environment: Development

Summary
-------
The Vercel logo sometimes fails to render when the page loads due to 404 on `/vercel.svg` in development environments.

Steps to Reproduce
------------------
1. Checkout the repo and run the app locally with `npm run dev`.
2. Navigate to the homepage and observe the Vercel logo spot where the image should appear.

Actual Result
-------------
- The Vercel logo element is present but the image `src` returns a 404 in certain environments without the asset.

Expected Result
---------------
- The logo should render the Vercel logomark when running locally.

Resolution / Triage
-------------------
- Root cause: missing `public/vercel.svg` file in this repository. Decision: this repository intentionally omits vendor assets — low priority. Marked WONTFIX.
