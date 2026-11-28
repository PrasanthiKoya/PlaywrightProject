import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage'; 
test('Verify successful login', async ({ page }) => {
    test.setTimeout(60_000); // Increases limit to 60 seconds
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('Veryfy invalied login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.login('invalid_user', 'invalid_password');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
  });
