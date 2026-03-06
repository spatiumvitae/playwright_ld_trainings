import {test, expect} from '@playwright/test';

test("Launching application on a browser", async({browser}) =>{
    // launching the browser
    let context = await browser.newContext();

    // open the new page
    let page = await context.newPage();

    // enter application url
    await page.goto("https://playwright.dev/docs/intro");
})
// if we used browser fixture, we will be able to access all the pages within that browser that opened during the test execution

test("launching demo webshop", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
})
// best time to use page fixture is when we have to work on single page application where all the activities will be performed on a single page itself


