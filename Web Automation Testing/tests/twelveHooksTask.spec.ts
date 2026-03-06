import {test, Page, Locator} from '@playwright/test'

test.describe.serial("Hooks", async()=>{

    let page:Page;
    test.beforeEach('setting up the context', async({browser})=>{
        const context = await browser.newContext();
        page = await context.newPage();
        await page.goto('https://demowebshop.tricentis.com/');
    })

    test('apparels and shoes', async()=>{
        await page.locator("a[href='/apparel-shoes']").first().click();
        const top:Locator =  page.getByAltText("Picture of 50's Rockabilly Polka Dot Top JR Plus Size");
        await top.click();
        await page.locator("#add-to-cart-button-5").click();
    })

    test('digital downloads', async()=>{
        await page.getByRole('link', { name: 'Digital downloads' }).first().click();
        await page.locator("input[value='Add to cart']").first().click();

    })

    test.afterEach('tearning down browser', async()=>{
        await page.waitForTimeout(2000);
        await page.close();
    })
    
})