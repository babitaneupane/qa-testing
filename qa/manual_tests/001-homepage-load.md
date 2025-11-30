# TC-001 — Homepage Load

Priority: High
Tested by: Manual

Objective
---------
Verify that the application homepage loads successfully and the main elements render as expected.

Preconditions
-------------
- App is deployed locally at http://localhost:3000 or available in a test environment.
- Browser is updated (Chrome, Firefox, Safari or Edge) and has no extensions interfering with page rendering.

Test Steps
----------
1. Open the browser and navigate to http://localhost:3000.
2. Wait for the page to finish loading.
3. Verify the main heading text is visible and reads "To get started, edit the page.tsx file.".
4. Confirm that the Next.js and Vercel logos are visible.
5. Click the "Documentation" link and verify it opens a new tab.

Expected Result
---------------
- The homepage loads without console errors and the heading is present.
- Logos are rendered, and the Documentation link opens the correct URL in a new tab.

Notes
-----
- If the page fails to load, note the exact error in the console and the network response codes.
