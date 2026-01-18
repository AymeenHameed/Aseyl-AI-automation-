import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Loginpage';

test.describe('Login Page Tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('invalid login shows error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('wrong@test.com', 'Password123');

    await expect(loginPage.getErrorText())
      .toHaveText('Your username is invalid!');
  });

  test('valid login should succeed', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('student', 'Password123');

    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');
  });

});
