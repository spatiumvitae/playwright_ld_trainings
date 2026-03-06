import {test, expect} from '@playwright/test'

test('Handling multiple tabs', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://demo.automationtesting.in/Windows.html");
    console.log("Title of the current page is ", await page.title());

    await page.getByRole("link", {name:"click"}).click();
    
    const[newPage] = await Promise.all([
        context.waitForEvent('page')
    ])

    await newPage.getByRole("link", {name:'About'}).click();
    console.log("title of new page", await newPage.title());

    //we can use the page fixture for accessing prev tab, we don't have to switch back or anything
    console.log('title of the main page is ', await page.title());

})