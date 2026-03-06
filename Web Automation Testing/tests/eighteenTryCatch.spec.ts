import {test, expect} from '@playwright/test';

test("Launching an application", async({page})=>{
    try{
        await page.goto("https://demowebshop.tricentis.com/login");
        await page.locator("#Email").fill("digitalacademy@gmail.com");
        await page.locator("#Password").fill("digital@123");
        await page.locator("[value='Log in']").click();
        const errorMsg:string = await page.locator(".validation-summary-errors").textContent()??"";
        expect(errorMsg).toContain('Login was unsuccessful. Please correct the errors and try again.'); 
    }catch(error){
        const success:string =await page.getByRole('link', {name:"digitalacademy@gmail.com"}).textContent()??"";
        await expect(success).toContain('digitalacademy@gmail.com')
        
    }
   


})


