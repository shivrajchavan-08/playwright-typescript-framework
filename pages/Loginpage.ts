import {Page, Locator} from '@playwright/test';
import {BasePage} from '../pages/Basepage';

export class LoginPage extends BasePage{
    readonly username: Locator;
    readonly password: Locator;
    readonly loginbutton: Locator;

    constructor (page:Page){
        super(page);
        this.username = page.getByRole('textbox', { name: 'Username' })
        this.password = page.getByRole('textbox', { name: 'Password' })
        // this.username = page.getByPlaceholder('Username')
        // this.password = page.getByPlaceholder('Password')
        this.loginbutton = page.getByRole('button', { name: 'Login' })
    }

    async LogintoApp(username: string, password: string){
        await this.Fillinput(this.username,username);
        await this.Fillinput(this.password,password);
        await this.ClickElement(this.loginbutton);
    }
}