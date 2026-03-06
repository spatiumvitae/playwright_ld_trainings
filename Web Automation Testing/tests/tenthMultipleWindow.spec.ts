import {test, expect, Locator} from '@playwright/test'

test('Handling multiple windows', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://demo.automationtesting.in/Windows.html");
    console.log('current title of the page is ', await page.title());
    await page.locator("a[href='#Seperate']").click();
    await page.locator("button.btn.btn-primary").click();

    const[newWindow] = await Promise.all([
        context.waitForEvent('page')
    ]) 

    await newWindow.getByRole("link", {name:'About'}).click();
    console.log("title of new page", await newWindow.title());
    console.log('title of the main page is ', await page.title());



})