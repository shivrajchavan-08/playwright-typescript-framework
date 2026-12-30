import {test as base} from '@playwright/test';
import {LoginPage} from '../pages/Loginpage';
import {DBPage} from '../pages/Dashboardpage';
import {setupeNetworkLogger} from '../utils/networklogger'
import {setupfilteredNWLogger} from '../utils/filterednetworkLogger';
type Appfixtures = {
    loginpage: LoginPage;
    dbpage: DBPage;
}

export const test = base.extend<Appfixtures>({
    loginpage: async ({page}, use) => {

        setupeNetworkLogger(page);
        setupfilteredNWLogger(page);   

        const loginpage = new LoginPage(page);
        await use(loginpage);
    },

    dbpage: async ({page}, use) => {
        const dbpage = new DBPage(page);
        await use (dbpage);
    }
});

export {expect} from '@playwright/test';
