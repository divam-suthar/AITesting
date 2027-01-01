import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly rememberMe: Locator;
  readonly forgotPasswordLink: Locator;
  readonly signupLink: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByRole("textbox", { name: /email/i });
    this.passwordInput = page.getByRole("textbox", { name: "Password", exact: true });
    this.loginButton = page.getByRole("button", { name: "Sign in", exact: true });
    this.rememberMe = page.locator("input[type='checkbox']").first();
    this.forgotPasswordLink = page.getByRole("button", { name: /forgot password/i }).first();
    this.signupLink = page.getByRole("link", { name: /sign up|free trial/i }).first();
    this.errorMessage = page.locator("[role='alert'], .error, [class*='error']").first();
  }

  async open(): Promise<void> {
    await this.page.goto(process.env.VWO_BASE_URL ?? "https://app.wingify.com/#/login");
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectLoginFormVisible(): Promise<void> {
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }
}
