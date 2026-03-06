import {test, expect} from '@playwright/test';

test("Launching an application", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login");
    await page.locator("#Email").fill("digitalacademy@gmail.com");
    await page.locator("#Password").fill("digital@123");
    // await page.locator(".button-1.login-button").click();
    await page.locator("[value='Log in']").click();
})

