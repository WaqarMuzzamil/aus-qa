import { ELEVATUS_LOGIN_URL } from "../../config";
import { Page, Locator } from '@playwright/test';

export class LoginPage {
    private cookiesCloseButton: Locator;
    private userNameInput: Locator;
    private passwordInput: Locator;
    private submitButton: Locator;
    private logoutButton: Locator;

    constructor(page: Page) {
        this.cookiesCloseButton = page.locator('i[class="mdi mdi-close-thick"]');
        this.userNameInput = page.locator('input[name="email"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.submitButton = page.locator('button[type="submit"]');
        this.logoutButton = page.locator('//span[text()="Logout"]');
    }

    async enterUserName(user: string) {
        await this.userNameInput.fill(user);
    }

    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async clickSignInButton() {
        await this.submitButton.click();
    }

    async closeCookiesBanner() {
        await this.cookiesCloseButton.click();
    }

    async gotoLoginPage(page: any) {
        await page.goto(ELEVATUS_LOGIN_URL);
    }

    async login(page: any, username: string, password: string) {
        await this.gotoLoginPage(page);
        await this.closeCookiesBanner();
        await this.enterUserName(username);
        await this.enterPassword(password);
        await this.clickSignInButton();
    }

    async loginAndWaitForDashboard(page: any, username: string, password: string) {
        await this.login(page, username, password);
        await page.waitForURL('**/jobs');
    }

    async logoutFromElevatus(page: any) {
        await this.logoutButton.click();
        await page.waitForURL('**/login');
    }
}
