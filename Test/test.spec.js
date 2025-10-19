import { test,expect } from '@playwright/test';

test('Проверка наличия футера', async ({ page }) => {
  await page.goto('https://gblnet.net/ru', { timeout: 60000, waitUntil: 'domcontentloaded' });

// Проверяем видимость всего footer
const footer = page.locator('footer');
await expect(footer).toBeVisible({ timeout: 15000 });
  await page.click('button', { name: "Начать проект" });