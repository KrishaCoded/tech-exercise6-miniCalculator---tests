import {test, expect } from '@playwright/test';

//Playwright System Test
test('simulates browser math clicks and displays answer correctly', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  await page.click('#btn-7');
  await page.click('#btn-add');
  await page.click('#btn-8');
  await page.click('#btn-equal');

  const display = page.locator('#display');
  await expect(display).toHaveText('15');
});

