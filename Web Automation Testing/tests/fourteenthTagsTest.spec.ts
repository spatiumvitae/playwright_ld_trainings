import {test, Page} from '@playwright/test'

test.describe.serial("performing end to end operation", {tag:"@Regression"}, async()=>{

    let page:Page;
    test.beforeAll('Launching an application on browser', async({browser})=>{
        const context = await browser.newContext();
        page = await context.newPage();
        await page.goto("https://demowebshop.tricentis.com/login");
    })

    test("Launching an application", async({})=>{
        await page.locator("#Email").fill("digitalacademy@gmail.com");
        await page.locator("#Password").fill("digital@123");
        await page.locator("[value='Log in']").click();
    })

    test('Working on dropdown', async({})=>{
        await page.goto("https://demowebshop.tricentis.com/");
        await page.click('text=Computers');
        await page.click('text=Desktops');
        await page.locator("#products-orderby").selectOption({index:3});
        
    })



})


