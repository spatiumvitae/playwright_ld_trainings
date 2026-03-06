import {test, expect} from '@playwright/test';

test('Validation Test', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");  
    await page.locator('a[href="/login"]').click();
    await page.locator("#Email").fill("digitalacademy@gmail.com");
    await page.locator("#Password").fill("digital@123");
    await page.locator("[value='Log in']").click();
    await expect(page.getByRole('link', {name:'digitalacademy@gmail.com'})).toBeVisible();
});
