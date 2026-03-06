import {test, expect} from '@playwright/test'

test('frames', async({page})=>{
    await page.goto('https://demo.automationtesting.in/Frames.html');
    const framewindow = page.frameLocator('#singleframe');
    await framewindow.locator('[type=text]').fill("karthik")
    console.log('text present on the iframe winbdow is ', await framewindow.locator('h5').textContent());
    await page.waitForTimeout(3000);

    await page.getByRole("link", {name:"Iframe with in an Iframe"}).click();
    const nestediFrame = page.frameLocator("iframe[src='MultipleFrames.html']");
    const iframeChild = nestediFrame.frameLocator("iframe[src='SingleFrame.html']");
    await iframeChild.locator("input[type='text']").fill("karthik");
    await page.waitForTimeout(3000);
})