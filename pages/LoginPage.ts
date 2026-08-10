import {Page , Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly dashboardTitle: Locator;

    constructor(page:Page){
        // Construtor Default do objetos
        this.page = page;

        this.usernameInput = page.locator (
            'input[name="username"]'
        );

        this.passwordInput = page.locator(
            'input[name="password"]'
        );
        
        this.loginButton = page.locator(
            'button[type="submit"]'
        )

        this.dashboardTitle = page.locator(
            'h6'
        );


    };

    async open() {
        await this.page.goto(
            'https://opensource-demo.orangehrmlive.com/'
        );
    }

    async login(username:string,password:string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}
