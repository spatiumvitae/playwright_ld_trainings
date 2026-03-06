import {Page, Locator} from '@playwright/test'

export class LoginPage{
    private readonly page:Page;
    private readonly username:Locator;
    private readonly password:Locator;
    private readonly loginButton:Locator;
    constructor(page:Page){
        this.page = page;
        this.username = this.page.locator("#loginusername");
        this.password = this.page.locator("#loginpassword");
        this.loginButton = this.page.getByRole('button', {name:'Log in'})
    }

    async performLogin(username:string, password:string):Promise<void>
    {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}