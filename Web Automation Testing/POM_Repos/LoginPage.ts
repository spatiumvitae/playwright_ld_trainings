import { BaseClass } from "./BaseClass";

class LoginPage extends BaseClass{

    emailText:any;
    passwordText:any;
    loginButton:any;

    constructor(page:any){
        super(page);
        this.emailText=page.locator("#Email");
        this.passwordText=page.locator("#Password");
        this.loginButton=page.locator("[value='Log in']");

    }

    async enterEmail(email:string){
        await this.emailText.fill(email);
    }   
    async enterPassword(password:string){
        await this.passwordText.fill(password);
    }
    async clickLoginButton(){
        await this.loginButton.click();
    }   
}

export{LoginPage}