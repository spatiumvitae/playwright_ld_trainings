import {test, expect} from '@playwright/test'

test('Mouse hovering', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    await page.locator("//ul[@class='top-menu']//a[contains(text(), 'Computers')]").hover();

    await page.pause();
})