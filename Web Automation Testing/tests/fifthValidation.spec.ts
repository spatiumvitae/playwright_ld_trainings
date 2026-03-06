import {test, expect} from '@playwright/test';

test('validation', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");  
    await page.locator('a[href="/login"]').click();
    await page.locator("#Email").fill("digitalacademy@gmail.com");
    await page.locator("#Password").fill("digital123");
    await page.locator("[value='Log in']").click();

    const errorMsg:String = await page.locator(".validation-summary-errors").innerText()??"";
//  expect(errorMsg).toBe("Login was unsuccessful. Please correct the errors and try again.);
    expect(errorMsg).toContain("Login was unsuccessful. Please correct the errors and try again.");

})