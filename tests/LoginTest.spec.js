import { test, expect } from "@playwright/test";
import loginPage from "../pages/loginPage";

test("Login with valid credentials", async ({ page }) => {
  const login = new loginPage(page);
  await login.gotoLoginPage();
  await login.enterUsername("superadmin");
  await login.enterPassword("superadmin");
  await login.clickLoginButton();
  await page.waitForNavigation();
  // Add assertions to verify successful login
  await expect(page).toHaveTitle("Bill Management System | SignIn");
  await page.waitForTimeout(2000);
});
