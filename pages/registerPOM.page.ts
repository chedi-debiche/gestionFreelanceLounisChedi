import { type Locator, type Page } from "@playwright/test"

export class RegisterPOMPage {
    readonly page: Page

    constructor(p: Page) {
        this.page = p
    }

    // 1. locators
    element = {
        
    }

    // 2. actions (async / await)
    async ouvrir(): Promise<void> {
        await this.page.goto("/")
    }

    // 3. getters : retournent un Locator, l'expect reste dans le test
    
}