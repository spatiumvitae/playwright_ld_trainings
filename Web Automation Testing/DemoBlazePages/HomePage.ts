import {Locator, Page, expect} from '@playwright/test'

export class HomePage{
    private readonly page:Page;
    private readonly loginLink:Locator;
    private readonly productsList:Locator;
    private readonly addToCartButton:Locator
    private readonly cartLink:Locator;

    constructor(page:Page){
        this.page = page;
        this.loginLink = this.page.getByRole('link', {name:'Log in'});
        this.productsList = this.page.locator("//h4[@class='card-title']/a");
        this.addToCartButton = this.page.locator('a:has-text("Add to cart")');
        this.cartLink = this.page.getByText('Cart').first();
    }

    async clickOnLoginLink():Promise<void>
    {
        await this.loginLink.click();
    }

    async addProductToCart(productName:string):Promise<void>
    {
        await expect(this.productsList.first()).toBeVisible();
        const prodElements = await this.productsList.all();
        console.log("Number of elements available on screen ", prodElements.length);
        for(const product of prodElements)
        {
            const name = await product.textContent();
            if(name?.trim() === productName){
                console.log("User clicked on ", name);
                await product.click();
                break;
            }
        }

        this.page.once('dialog', async(dialog)=>{
            if(dialog.message().includes('added')){
                await dialog.accept();
            }
        });
        await this.addToCartButton.click();

    }

    async addProductToCart2(productName:string){
        await this.page.locator("//h4[@class='card-title']/a", {hasText:productName}).click();

        this.page.once('dialog', async(dialog)=>{
            if(dialog.message().includes('added')){
                await dialog.accept();
            }
        });
        await this.addToCartButton.click();
    }

    async openCart():Promise<void>
    {
        await this.cartLink.click();
    }
}