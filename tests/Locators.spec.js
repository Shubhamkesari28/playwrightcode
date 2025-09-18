import { test, expect } from '@playwright/test';

test('Locators', async ({ page }) => {
  await page.goto('/');
  await page.click('id=login2');
  await page.fill('id=loginusername', 'pavanol');
  await page.fill('id=loginpassword', 'test@123');
  await page.click("//button[normalize-space()='Log in']");
  const logoutlink = await page.locator("//a[normalize-space()='Log out']");
  await expect(logoutlink).toBeVisible();
  await page.close();
});
