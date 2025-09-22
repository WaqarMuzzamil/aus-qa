import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Elevatus/login';
import { JEDLoginPage } from '../pages/Jed/loginPage';
import { RecruiterOverviewPage } from '../pages/Jed/recruiterOverviewPage';
import { ELEVATUS_USERNAME, ELEVATUS_PASSWORD, JED_USERNAME, JED_PASSWORD } from '../config';
import { Jobs } from '../pages/Elevatus/jobs';

test.describe('Test to validate User Application submitted through elevantus', () => {
    test('Elevatus login should succeed', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.loginAndWaitForDashboard(page, ELEVATUS_USERNAME, ELEVATUS_PASSWORD);
        
        const jobs = new Jobs(page);
        await jobs.navigateToCategoryPage(page);
        await jobs.selectJobCategoryAndContinue('new candidate');
        await jobs.clickFillInManuallyAndFill(page);
        await jobs.navigateToJobsPage(page);
        await jobs.searchJobByTitleAndClickApply(page, 'new candidate automation');
        await jobs.verifyNavigationToJobDetailsPageAndClickApply(page, '**/material-coordinator-1758443998', 'new candidate automation');
        await loginPage.logoutFromElevatus(page);

        // JED Login and validations

        const jedLoginPage = new JEDLoginPage(page);
        await jedLoginPage.loginAndWaitForDashboard(page, JED_USERNAME, JED_PASSWORD);
        const recruiterOverviewPage = new RecruiterOverviewPage(page);
        await recruiterOverviewPage.clickEvaRecAndValidateNavigation(page);
        await recruiterOverviewPage.clickJobTitleAndValidateNavigation(page);
        await recruiterOverviewPage.searchJobByTitleAndValidateCountToBeOne(page, 'waqar');
    });
});