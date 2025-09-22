import { ELEVATUS_CATEGORY_URL, ELEVATUS_JOBS_URL } from "../../config";
import { Page, Locator, expect } from '@playwright/test';
import { SubmitCVForm } from "./submitcvform";

export class Jobs {
    private cookiesCloseButton: Locator;
    private jobTitleSearchInput: Locator;
    private jobSearchButton: Locator;
    private jobApplyButton: Locator;
    private jobTitle: Locator;
    private reapplyPopupButton: Locator;
    private jobCategory: Locator;
    private jobCategoryOption: Locator;
    private jobCategoryContinuteButton: Locator;
    private fillInManuallyButton: Locator;

    constructor(page: Page) {
        this.cookiesCloseButton = page.locator('i[class="mdi mdi-close-thick"]');
        this.jobTitleSearchInput = page.locator('//label[text()="Job Title"]//following-sibling::div//input');
        this.jobSearchButton = page.locator('//button[text()="Search"]');
        this.jobApplyButton = page.locator('//button//span[text()="Reapply" or text()="Apply"]');
        this.jobTitle = page.locator('//h4[contains(@class,"text-main")]');
        this.reapplyPopupButton = page.locator('//form[@id="sharedDialogFormId"]//span[text()="Reapply"]//parent::button');
        this.jobCategory = page.locator('input[id="tags-outlined"]');
        this.jobCategoryOption = page.locator('//li[text()="new candidate"]');
        this.jobCategoryContinuteButton = page.locator('//button[text()="Continue"]');
        this.fillInManuallyButton = page.locator('//button[text()="Fill in manually"]');
    }

    async navigateToCategoryPage(page: any) {
        await page.goto(ELEVATUS_CATEGORY_URL);
        await page.waitForURL('**/register/select-category');
    }

    async navigateToJobsPage(page: any) {
        await page.goto(ELEVATUS_JOBS_URL);
        await page.waitForURL('**/jobs');
    }

    async selectJobCategoryAndContinue(category: string) {
        await this.cookiesCloseButton.click();
        await this.jobCategory.fill(category);
        await this.jobCategoryOption.click();
        await this.jobCategoryContinuteButton.click();
    }

    async searchJobByTitleAndClickApply(page: any, jobTitle: string) {
        await this.jobTitleSearchInput.fill(jobTitle);
        await this.jobSearchButton.first().click();
        await this.jobApplyButton.first().click();
    }

    async clickFillInManuallyAndFill(page: any) {
        await this.fillInManuallyButton.click();
        const submitCVForm = new SubmitCVForm(page);
        await submitCVForm.fillJobApplicationForm(page);
    }

    async verifyNavigationToJobDetailsPageAndClickApply(page: any, expectedUrlPart: string, jobTitle: string) {
        await page.waitForURL(expectedUrlPart);
        const title = await this.jobTitle.textContent();
        expect(title).toContain(jobTitle);
        await this.jobApplyButton.first().click();
        if (await this.reapplyPopupButton.isVisible({ timeout: 5000 })) {
            await this.reapplyPopupButton.click();
        }
    }
}
