import { type Locator, type Page } from "@playwright/test"

export class HomePage {
    readonly page: Page

    constructor(p: Page) {
        this.page = p
    }

    // 1. locators
    element = {
        cnxReussie: () => this.page.getByText('Inscription réussie', { exact: true }),
    }

    // 2. actions (async / await)
   

    // 3. getters : retournent un Locator, l'expect reste dans le test

     getMsg() {
        return this.element.cnxReussie()
    }
    
}