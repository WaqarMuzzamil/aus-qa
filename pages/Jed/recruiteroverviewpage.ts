import { Page, Locator, expect } from '@playwright/test';

export class RecruiterOverviewPage {
    private evarec: Locator;
    private jobTitleLink: Locator;
    private jobSearch: Locator;
    private searchIcon: Locator;
    private appliedJobs: Locator;

    constructor(page: Page) {
        this.evarec = page.locator('div[aria-label="EVA-REC"]');
        this.jobTitleLink = page.locator('span[aria-label="new candidate automation"]');
        this.jobSearch = page.locator('input[placeholder="Search..."]');
        this.searchIcon = page.locator('span[class="fas fa-search"]');
        this.appliedJobs = page.locator('div[class="candidate-item-wrapper"]');
    }

    async clickEvaRecAndValidateNavigation(page: any) {
        await expect(this.evarec).toBeVisible();
        await this.evarec.click();
        await page.waitForURL('**/recruiter/job/manage');
    }

    async clickJobTitleAndValidateNavigation(page: any) {
        await expect(this.jobTitleLink).toBeVisible();
        await this.jobTitleLink.click();
        await page.waitForURL('**/recruiter/job/manage/pipeline/bb5a3885-04f9-45b4-bf3f-34d240c297fd');
    }

    async searchJobByTitleAndValidateCountToBeOne(page: any, jobTitle: string) {
        await this.jobSearch.fill(jobTitle);
        await this.searchIcon.click();
        await expect(this.appliedJobs).toHaveCount(1, { timeout: 10000 });
    }
}
