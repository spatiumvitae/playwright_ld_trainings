import {Page, Locator} from '@playwright/test';

export class LandingPage{
    private readonly page:Page;
    constructor(page:Page){
        this.page = page;
    }

    async goToURL(url:string){
        await this.page.goto(url);
    }
}