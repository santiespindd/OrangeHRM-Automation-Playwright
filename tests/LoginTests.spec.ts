import test, { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { ROUTES } from "../utils/ROUTES";

test.describe('Login test cases', () => {


  
test('User can login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(
    process.env.ORANGEHRM_USERNAME!,
    process.env.ORANGEHRM_PASSWORD!
  );

  await expect(page).toHaveURL(ROUTES.dashboard);

  // Validate dashboard is visible
  await expect(page.locator('h6')).toHaveText('Dashboard');
});

test('User cannot login with invalid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(
    'invalid_username',
    'invalid_password'
  );

  await expect(loginPage.errorMessage).toBeVisible(); 
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).toContain('Invalid credentials');

 });




test('User remains logged in after page refresh and cannot access login page again', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(
    process.env.ORANGEHRM_USERNAME!,
    process.env.ORANGEHRM_PASSWORD!
  );

  // Ensure user is logged in
  await expect(page).toHaveURL(ROUTES.dashboard);

  // Refresh page
  await page.reload();
  await expect(page).toHaveURL(ROUTES.dashboard);
  // Try to go back to login page
  await page.goto('/web/index.php/auth/login');

  // User should be redirected back to dashboard
  await expect(page).toHaveURL(ROUTES.dashboard);
});

})

