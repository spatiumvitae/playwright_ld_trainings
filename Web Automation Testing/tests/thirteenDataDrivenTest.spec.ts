import {test, Page} from '@playwright/test'
const testData = JSON.parse(JSON.stringify(require("../TestData/loginData.json")))

test.describe.serial('performing data driven test', async()=>{
    let page:Page;

    test.beforeAll('Launching an application', async({browser})=>{
        const context = await browser.newContext();
        page = await context.newPage();
        await page.goto('https://demowebshop.tricentis.com/login');
    })

    test('Launching an application on browser', async()=>{
        await page.locator('#Email').fill(testData.email);
        await page.locator('#Password').fill(testData.password);
        await page.locator("[value='Log in']").click();
    })

    test.afterAll('closing the application', async()=>{
        await page.close();
    })

})