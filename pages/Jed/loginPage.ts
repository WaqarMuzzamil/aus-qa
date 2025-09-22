import { JED_LOGIN_URL } from "../../config";
import { Page, Locator, expect } from '@playwright/test';

export class JEDLoginPage {
    private cookiesCloseButton: Locator;
    private userNameInput: Locator;
    private passwordInput: Locator;
    private submitButton: Locator;

    constructor(page: Page) {
        this.userNameInput = page.locator('input[placeholder="Email"]');
        this.passwordInput = page.locator('input[type="password"]');
        this.submitButton = page.locator('//button[@type="submit"]');
    }

    async enterUserName(user: string) {
        await this.userNameInput.fill(user);
    }

    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async clickSignInButton(page: any) {
        await page.waitForTimeout(5000);
        await expect(this.submitButton).toBeVisible();
        await this.submitButton.click();
    }

    async gotoLoginPage(page: any) {
        await page.goto(JED_LOGIN_URL);
    }

    async login(page: any, username: string, password: string) {
        await this.gotoLoginPage(page);
        await this.enterUserName(username);
        await this.enterPassword(password);
        await this.clickSignInButton(page);
    }

    async loginAndWaitForDashboard(page: any, username: string, password: string) {
        await this.login(page, username, password);
        await page.waitForURL('**/recruiter/overview');
    }
}
