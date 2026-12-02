import{test,expect} from "@playwright/test"
test("Checkbox",async ({page}) => {
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0");
    await page.locator("#domain_a").check();
    
    await page.locator("#domain_b").check();
    await page.locator("#domain_a").uncheck();
    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0");
    //await page.getByRole("radio",{name:'Wallet'}).check();
    await page.locator("#attended_a").check();
});