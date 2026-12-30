import {test as setup, expect} from '@playwright/test';
import {LoginPage} from '../pages/Loginpage';
import fs from 'fs';
import path from 'path';

const authfile = path.resolve('.auth/user.json');

setup('Global security authentication setup', async ({page})=>{
    const dir = path.dirname(authfile);
    if(!fs.existsSync(dir)){
        fs.mkdirSync(dir, {recursive:true})
    }

    const loginPage= new LoginPage(page);
    const user = process.env.TEST_USERID || '';
    const pass = process.env.TEST_PASSWORD || '';

    await loginPage.navigateTo('/web/index.php/auth/login');
    await page.waitForLoadState('networkidle');
    await loginPage.LogintoApp(user, pass);

    await page.waitForURL('**dashboard**', {timeout: 15000});

    await expect(
        page.getByRole('heading', { name: 'Dashboard', exact: true })
    ).toBeVisible({timeout: 15000});
    await page.context().storageState({path: authfile})

    console.log('Auth saved Successfully!!')

})