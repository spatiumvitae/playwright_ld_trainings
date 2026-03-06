import {test, expect, Locator} from '@playwright/test'

test('Scrolling the webpage', async({page})=>{
    
    await page.goto('https://demo.automationtesting.in/Register.html');

    await page.locator("input[placeholder='First Name']").fill("karthik");
    await page.locator("input[placeholder='Last Name']").fill("valiveti");
    await page.locator(".select2-selection.select2-selection--single").scrollIntoViewIfNeeded();
    await page.locator(".select2-selection.select2-selection--single").click();
    await page.locator(".select2-search__field").fill("ia");

    const countryList:Locator = page.locator("#select2-country-results li");
    const count = await countryList.count();
    for(let i=0; i<count; i++){
        const countryName = await countryList.nth(i).textContent();
        if(countryName === "India"){
            await countryList.nth(i).click();
            break;
        }
    }

    await page.waitForTimeout(3000);
    
})