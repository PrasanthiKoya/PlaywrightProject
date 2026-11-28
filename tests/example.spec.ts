import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('Navigate To webpage', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  //validate the url of the page
  await expect(page).toHaveURL('https://playwright.dev/');
  //validate the title of the page
  await expect(page).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright');
  
});

test('Navigate to installation page', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  //validate the url of the page
  await expect(page).toHaveURL('https://playwright.dev/');
  //validate the title of the page
  await expect(page).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright');
  //tap on the get started link
  await page.getByRole('link', { name: 'Get started' }).click();
  //validate the url of the page
  //await expect(page).toHaveURL('https://playwright.dev/docs/intro');
  //validate the title of the page
  //await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});