import { type Locator, type Page } from "@playwright/test"

export class RegisterPOMPage {
    readonly page: Page

    constructor(p: Page) {
        this.page = p
    }

    // 1. locators
    element = {
        fullname: () => this.page.getByRole('textbox', { name: 'Jean Dupont' }),
        email: () => this.page.getByRole('textbox', { name: 'contact@societe.com' }),
        telephone: () => this.page.getByRole('textbox', { name: '+33 6 12 34 56' }),
        siret: () => this.page.getByRole('textbox', { name: '12345678901234' }),
        password: () => this.page.getByRole('textbox', { name: '********' }),
        codePromo: () => this.page.getByRole('textbox', { name: 'PROMO2025' }),


        registerBtn: () => this.page.getByRole('button', { name: 'S\'inscrire' }),

        
    }

    // 2. actions (async / await)
   

    async saisirFullname(fn: string)  {
        await this.element.fullname().fill(fn)
    }
     async saisirEmail(e: string)  {
        await this.element.email().fill(e)
    }
     async saisirTelephone(t: string)  {
        await this.element.telephone().fill(t)
    }
     async saisirSiret(s: string)  {
        await this.element.siret().fill(s)
    }
     async saisirPassword(p: string)  {
        await this.element.password().fill(p)
    }
     async saisirCodePromo(cp: string)  {
        await this.element.codePromo().fill(cp)
    }

    // 3. getters : retournent un Locator, l'expect reste dans le test

    async clickRegister() {
        await this.element.registerBtn().click()
    }
    
}