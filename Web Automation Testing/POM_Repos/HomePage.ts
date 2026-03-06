import { BaseClass } from "./BaseClass";

class HomePage extends BaseClass {

    loginLink: any;

    constructor(page: any) {
        super(page);
        this.loginLink = page.getByRole("link", { name: "Log in" });
    }

    async clickOnLoginLink() {
        await this.loginLink.click();
    }
}

export { HomePage }