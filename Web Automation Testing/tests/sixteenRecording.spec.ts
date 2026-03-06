import {test, expect} from '@playwright/test'

test('recording', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/")
 await page.getByRole('link', { name: '+' }).first().click();
  await page.getByRole('link', { name: '+' }).nth(1).click();
  await page.getByRole('link', { name: '+' }).nth(2).click();
  await page.getByRole('button', { name: 'ADD TO CART' }).nth(2).click();
  await page.getByRole('link', { name: 'Cart' }).click();
  await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
  await page.getByRole('button', { name: 'Place Order' }).click();
  await page.getByRole('button', { name: 'Proceed' }).click();
    await page.pause();
})