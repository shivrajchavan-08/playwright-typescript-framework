import {test, expect} from '../fixtures/Base.fixtures';
import fs from 'fs';
import path from 'path';

test ('OrangeHRM login and dashboard verification', async ({loginpage, dbpage}) =>{
    await loginpage.navigateTo('/web/index.php/dashboard/index')
    // await loginpage.LogintoApp(
    //     process.env.TEST_USERID!,
    //     process.env.TEST_PASSWORD!
    // );

    await expect (dbpage.dashboardheading).toBeVisible({timeout: 10000});

    const username = await dbpage.getusertext();
    const dbHeading = await dbpage.getdashboardtext();
    const captured_at = new Date().toISOString();

    const TestData = {
        testname: 'OrangeHRM Login Test',
        username: username,
        DBheading: dbHeading,
        captured_at:captured_at
    }

    // path to save data
    const outputdir = path.resolve('test-artifacts/data');
    const outputfile = path.join(outputdir, 'testouput.json')

    try{
        if(!fs.existsSync(outputdir)){
            fs.mkdirSync(outputdir, {recursive: true});
        }

        fs.writeFileSync( outputfile, JSON.stringify(TestData, null, 2), 'utf8');

        console.log (`TestData Save To ${outputfile}`)
    }

    catch(error){
        console.warn ('Failed to save TestData:', error)

    }

})