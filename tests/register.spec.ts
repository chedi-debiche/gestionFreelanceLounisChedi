import {test,expect} from "playwright/test";
import { RegisterPOMPage } from "../pages/registerPOM.page";
import { HomePage } from "../pages/homePOM.page";
import { faker } from "@faker-js/faker";

let rp : RegisterPOMPage
let hp : HomePage

test.beforeEach("setup",async ({page})=>{
    await page.goto("https://thrundrz.fr/gestion/newcompte")
    rp = new RegisterPOMPage(page)
    hp = new HomePage(page)

})

test("register test",{tag: ['@Smoke', '@TNR', '@chedi']},async({page})=>{

    const siret = Array.from({ length: 14 }, () => Math.floor(Math.random() * 10)).join('');


    await rp.saisirFullname(faker.person.fullName())
    await rp.saisirEmail(faker.internet.email())
    await rp.saisirTelephone(faker.phone.number())
    await rp.saisirSiret(siret)
    await rp.saisirPassword(faker.internet.password())
    // await rp.saisirCodePromo("PROMO2025")
    await rp.clickRegister()
    // await expect(hp.getMsg()).toBeVisible();
    await expect(page).toHaveURL("https://thrundrz.fr/gestion/EspaceClient")


})