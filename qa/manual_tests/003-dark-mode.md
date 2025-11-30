# TC-003 — Dark Mode / Theming

Priority: Low
Tested by: Manual

Objective
---------
Confirm that dark mode styling is applied correctly when using system dark mode or a class toggle.

Preconditions
-------------
- Browser supports the prefers-color-scheme media query or the app provides a dark toggle.

Test Steps
----------
1. Enable dark mode in the operating system / browser and reload the page.
2. Verify that the main content switches to dark backgrounds and readable text (e.g., heading color changes to light tone).
3. Inspect the class list on the root container and verify the expected dark class is present when using the app's dark toggle.

Expected Result
---------------
- Dark background and light text are applied consistently across the page and there is sufficient contrast.

Notes
-----
- Use an accessibility contrast checker for quantitative verification (WCAG AA/AAA).
