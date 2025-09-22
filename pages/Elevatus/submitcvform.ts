import { Page, Locator } from '@playwright/test';
import { generateRandomSubmitCVFormData } from '../../Interfaces/submitcvformmodel';

export class SubmitCVForm {
    private general: Locator;
    private phone: Locator;
    private dob: Locator;
    private gender: Locator;
    private nationality: Locator;
    private salutation: Locator;
    private nationalId: Locator;
    private address: Locator;
    private city: Locator;
    private postalCode: Locator;
    private country: Locator;
    private rightToWork: Locator;
    private documentType: Locator;
    private preferredJobType: Locator;
    private willingToTravel: Locator;
    private willingToRelocate: Locator;
    private ownACar: Locator;
    private skill1: Locator;
    private skill2: Locator;
    private skill3: Locator;
    private submitButton: Locator;
    private confirmButton: Locator;

    constructor(page: Page) {
        this.general = page.locator('textarea[name="description"]');
        this.phone = page.locator('input[placeholder="Phone number"]');
        this.dob = page.locator('input[placeholder="yyyy-mm-dd"]');
        this.gender = page.locator('//div[label[text()="Gender"]]//button');
        this.nationality = page.locator('//div[label[text()="Nationality"]]//button');
        this.salutation = page.locator('//div[label[text()="Salutation"]]//button');
        this.nationalId = page.locator('input[name="national_id"]');
        this.address = page.locator('input[name="address"]');
        this.city = page.locator('input[name="city"]');
        this.country = page.locator('//div[label[text()="Country"]]//button[@title="Open"]');
        this.postalCode = page.locator('input[name="city"]');
        this.rightToWork = page.locator('//div[label[text()="Country"]]//button[@title="Open"]');
        this.documentType = page.locator('//div[label[text()="Document type"]]//button');
        this.preferredJobType = page.locator('//div[label[text()="Preferred job types"]]//button');
        this.willingToTravel = page.locator('//div[label[text()="Are you willing to travel?"]]//button');
        this.willingToRelocate = page.locator('//div[label[text()="Are you willing to relocate?"]]//button');
        this.ownACar = page.locator('//div[label[text()="Do you own a vehicle?"]]//button');
        this.skill1 = page.locator('input[placeholder="Skills #1"]');
        this.skill2 = page.locator('input[placeholder="Skills #2"]');
        this.skill3 = page.locator('input[placeholder="Skills #3"]');   
        this.submitButton = page.locator('button[type="submit"]');
        this.confirmButton = page.locator('//button[text()="Confirm"]');
    }

    async fillJobApplicationForm(page: any) {
        await this.general.fill(generateRandomSubmitCVFormData().general);
        await this.phone.fill(generateRandomSubmitCVFormData().phone);
        await this.dob.fill(generateRandomSubmitCVFormData().dob);
        await this.gender.click();
        await page.locator('//li[text()="'+generateRandomSubmitCVFormData().gender+'"]').click();
        await this.nationality.click();
        await page.locator('//li[text()="'+generateRandomSubmitCVFormData().nationality+'"]').click();
        await this.salutation.click();
        await page.locator('//li[text()="'+generateRandomSubmitCVFormData().salutation+'"]').click();
        await this.nationalId.fill(generateRandomSubmitCVFormData().nationalId);
        await this.address.fill(generateRandomSubmitCVFormData().address);
        await this.city.first().fill(generateRandomSubmitCVFormData().city);
        await this.postalCode.last().fill(generateRandomSubmitCVFormData().postalCode);
        await this.country.first().click();
        await page.locator('//li[text()="'+generateRandomSubmitCVFormData().country+'"]').click();
        await this.rightToWork.last().click();
        await page.locator('//li[text()="'+generateRandomSubmitCVFormData().rightToWork+'"]').click();
        await this.documentType.click();
        await page.locator('//li[text()="'+generateRandomSubmitCVFormData().documentType+'"]').click();
        await this.preferredJobType.click();
        await page.locator('//li[text()="'+generateRandomSubmitCVFormData().preferredJobType+'"]').click();
        await this.willingToTravel.click();
        await page.locator('//li[text()="'+generateRandomSubmitCVFormData().willingToTravel+'"]').click();
        await this.willingToRelocate.click();
        await page.locator('//li[text()="'+generateRandomSubmitCVFormData().willingToRelocate+'"]').click();
        await this.ownACar.click();
        await page.locator('//li[text()="'+generateRandomSubmitCVFormData().ownACar+'"]').click();
        await this.skill1.fill(generateRandomSubmitCVFormData().skill1);
        await this.skill2.fill(generateRandomSubmitCVFormData().skill2);
        await this.skill3.fill(generateRandomSubmitCVFormData().skill3);
        await this.submitButton.click();
        await this.confirmButton.click();
    }
}
