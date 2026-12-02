import{test,expect} from"@playwright/test"
test("locators", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    await expect(page).toHaveURL("https://demoapps.qspiders.com/ui?scenario=2")
    await expect(page.getByPlaceholder("Enter Your Email",{exact:true})).toBeVisible();
})