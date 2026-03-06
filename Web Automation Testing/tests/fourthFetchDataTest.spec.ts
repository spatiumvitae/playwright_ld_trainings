import {test, expect} from '@playwright/test';

test('Launching and fetching data from the application', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");  
    await page.locator('a[href="/login"]').click();
    await page.locator("#Email").fill("digitalacademy@gmail.com");
    await page.locator("#Password").fill("digital123");
    await page.locator("[value='Log in']").click();

    // const errroMsg = await page.locator(".validation-summary-errors").textContent();
    const errorMsg:String = await page.locator(".validation-summary-errors").innerText()??"";

    // expression after ?? will be executed only when the left side expression results in null or undefined
    // so here if innerText() returns null or undefined, then errorMsg will be assigned to empty string ""
    // since we cant assign null or undefined to a variable of type string
    console.log("Error message is: "+errorMsg);

})