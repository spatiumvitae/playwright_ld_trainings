import {test, expect, Locator} from '@playwright/test';

test("Registering a new user on demo webshop", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");  
    await page.locator('a[href="/register"]').click();

    await page.getByRole('radio', {name:'Male', exact:true}).check();
    await page.fill("#FirstName", 'valiveti');
    await page.fill("#LastName", 'karthik');
    await page.locator("#Email").fill("saikarthikk06@gmail.com");
    await page.locator("#Password").fill("Karthik@1234");
    await page.locator("#ConfirmPassword").fill("Karthik@1234");

    await page.locator("#register-button").click();
});