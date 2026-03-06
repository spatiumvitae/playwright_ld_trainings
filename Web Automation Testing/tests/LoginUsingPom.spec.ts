import {test} from '@playwright/test'

const{BaseClass} = require('../POM_Repos/BaseClass');
const{LoginPage} = require('../POM_Repos/LoginPage');
const{HomePage} = require('../POM_Repos/HomePage');


test('Login using POM', async({page})=>{
    const baseclass = new BaseClass(page);
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    await baseclass.goToURL("https://demowebshop.tricentis.com/");
    await homePage.clickOnLoginLink();
    await loginPage.enterEmail("digitalacademy@gmail.com");
    await loginPage.enterPassword("digital@123");
    await loginPage.clickLoginButton();
})