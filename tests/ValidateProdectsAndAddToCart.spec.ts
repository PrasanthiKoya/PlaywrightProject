import { LoginPage } from '../pages/loginPage';
import { ProductsPage } from '../pages/productsPage';
import { test } from '@playwright/test';

test('Validate products and add to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.login('standard_user', 'secret_sauce');

  const productsPage = new ProductsPage(page);
  await productsPage.verifyProductsPage();
  await productsPage.addProductToCart('Sauce Labs Backpack');
});