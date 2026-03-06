import {test, expect, Locator} from '@playwright/test'

test('Handling Multiple element test', async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/');
    
    const computers:Locator[] = await page.locator("*[href='/computers']").all();
    console.log("Total number of elements matching the locator ",computers.length);

    const links:Locator = page.locator('a');
    const totallinks:number = await links.count();
    console.log('Total number of links present on the webpage is ', await links.count());

    for(let i = 0; i<totallinks; i++){
        console.log(`Text present at ${i}th index is ` + await links.nth(i).textContent());
    }


})