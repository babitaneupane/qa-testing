# TC-002 — Navigation Links

Priority: Medium
Tested by: Manual

Objective
---------
Verify all external navigation links on the homepage open correctly and follow accessibility guidelines (link targets and rel attributes).

Preconditions
-------------
- Homepage is accessible in the browser.

Test Steps
----------
1. On the homepage, find the "Templates" link and click it.
2. Verify that the link opens in a new tab and points to the Vercel templates URL.
3. Find the "Learning" link and click it.
4. Verify that the link opens in a new tab and points to the Next.js learning center URL.
5. Confirm that all external links include rel="noopener noreferrer" when opening in a new tab.

Expected Result
---------------
- Each link opens the correct external URL in a new tab and uses appropriate rel attributes.

Notes
-----
- If links open in the same tab, consider whether this is intentional UX and document the decision.
