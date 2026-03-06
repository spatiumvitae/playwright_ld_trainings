import {Locator, test} from '@playwright/test';

test('Working on dropdown', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    // click on computers link
    await page.click('text=Computers');
    await page.click('text=Desktops');

    // click on sort by dropdown
    // select by value
    await page.locator("#products-orderby").selectOption("https://demowebshop.tricentis.com/desktops?orderby=5");
    await page.waitForTimeout(2000);
// select by visible text
    await page.locator("#products-orderby").selectOption("Created on");
    await page.waitForTimeout(2000);
// select by index
    await page.locator("#products-orderby").selectOption({index:3});
    await page.waitForTimeout(2000);
    
})