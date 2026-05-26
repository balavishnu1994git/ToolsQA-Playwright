import { test as setup } from '@playwright/test';

setup('Create customer 02 auth', async ({ page }) => {
  const email = "customer2@practicesoftwaretesting.com";
  const password = "welcome01";
  const customer02AuthFile = ".auth/customer02.json";

  await page.goto("https://practicesoftwaretesting.com/auth/login");

  await page.getByPlaceholder('Your email').fill(email);
  await page.getByPlaceholder('Your password').fill(password);

  
  await page.getByRole('button', { name: 'Login' }).click();

  // ✅ Wait for successful login
  await page.waitForURL(/account/);

  // ✅ Save session
  await page.context().storageState({ path: customer02AuthFile });
});