import { HomePage } from "../DemoBlazePages/HomePage";
import { LandingPage } from "../DemoBlazePages/LandingPage";
import { LoginPage } from "../DemoBlazePages/LoginPage";

import {test, expect, Locator, Page} from '@playwright/test'

test.describe.serial('End to end testing using POM framework', async()=>{
    let page:Page;
    test.beforeAll('Launching an application', async({browser})=>{
        const context = await browser.newContext();
        page = await context.newPage();

        const lp = new LandingPage(page);
        await lp.goToURL("https://www.demoblaze.com/");
    })

    
    test('End to end testing using POM framework', async()=>{
        // Homepage
        const hp = new HomePage(page);
        await hp.clickOnLoginLink();

        // Login page
        const lop = new LoginPage(page);
        await lop.performLogin("karthik_27", "karthik@123")

        await hp.addProductToCart2("Sony vaio i5")
        await hp.openCart();
    })
})
