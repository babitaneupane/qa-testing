import { test, expect } from '@playwright/test';

test.describe('Homepage (e2e)', () => {
  test('should display heading and external docs link', async ({ page }) => {
    await page.goto('/');

    // heading present
    const heading = page.locator('h1');
    await expect(heading).toHaveText('To get started, edit the page.tsx file.');

    // documentation link should open in new tab and have target attribute
    const docs = page.getByRole('link', { name: /Documentation/i });
    await expect(docs).toHaveAttribute('target', '_blank');
  });
});
