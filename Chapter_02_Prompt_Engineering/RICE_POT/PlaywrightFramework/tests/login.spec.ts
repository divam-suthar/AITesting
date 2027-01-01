import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test.describe("VWO login", () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).open();
  });

  test("login page exposes authentication controls", async ({ page }) => {
    const login = new LoginPage(page);
    await login.expectLoginFormVisible();
    await expect(login.forgotPasswordLink).toBeVisible();
  });

  test("invalid credentials remain on the login page", async ({ page }) => {
    const login = new LoginPage(page);
    await login.login("invalid.user@example.invalid", "DefinitelyWrongPassword!123");
    await expect(page).toHaveURL(/#\/login/);
  });

  test("valid credentials enter the application", async ({ page }) => {
    const username = process.env.VWO_USERNAME;
    const password = process.env.VWO_PASSWORD;
    test.skip(!username || !password, "Set VWO_USERNAME and VWO_PASSWORD to run the valid-login test");

    const login = new LoginPage(page);
    await login.login(username!, password!);
    await expect(page).not.toHaveURL(/#\/login/, { timeout: 30_000 });
  });
});
