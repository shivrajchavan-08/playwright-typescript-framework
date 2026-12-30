import {Page, Locator, expect} from '@playwright/test';
import{BasePage} from '../pages/Basepage';

export class DBPage extends BasePage{
    readonly dashboardheading: Locator;
    readonly getusername: Locator;

    constructor (page:Page){
    super(page);
    this.dashboardheading = page.getByRole('heading', { name: 'Dashboard', exact: true });
    this.getusername= page.locator('p.oxd-userdropdown-name');
    }

    async VerifyDBHeading(){
        await expect(this.dashboardheading).toBeVisible();
    }

    async getusertext(): Promise<string>{
        return await this.getusername.innerText();
    }

    async getdashboardtext(): Promise<string>{
        return await this.dashboardheading.innerText();
    }
}