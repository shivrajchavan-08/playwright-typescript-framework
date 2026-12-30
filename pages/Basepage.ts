import {Page, Locator} from '@playwright/test';

export class BasePage{
    readonly page:Page;

    constructor (page:Page){
        this.page = page;
    }

    async navigateTo(path: string ='') {
  try {
    await this.page.goto(path, {waitUntil: 'domcontentloaded'});
  } catch (error) {
    // This will print the exact reason (e.g., net::ERR_NAME_NOT_RESOLVED or Timeout)
    throw new Error(`❌ Navigation failed for path [${path}]. Technical Reason: ${error}`);
  }
}

    async ClickElement(locator: Locator, timeout = 10000){
       try {
        await locator.waitFor({state:'visible', timeout})
        await locator.click();
       } catch (error){
        throw new Error(`Failed to click element`);
       }
    }

    async Fillinput(locator: Locator, value: string, timeout = 10000){
        try{
            await locator.waitFor({state: 'visible', timeout});
            await locator.fill(value);
        } catch (error){
            throw new Error(`Failed to fill the value [${value}]. Technical details: ${error}`);
        }
    }

}