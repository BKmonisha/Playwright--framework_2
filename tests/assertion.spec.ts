import{test,expect} from "@playwright/test"
test("Assertion",async({page})=>{
    await page.goto("https://eventhub.rahulshettyacademy.com/login ");
    //Auto retrying assertion --to verify URL
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/login ");
    await expect.soft(page.getByPlaceholder("you@email.com")).toBeVisible()
    await page.getByPlaceholder("you@email.com").fill("test45@gmail.com");
    await page.locator('//input[@id="password"]').fill("Monisha@123");
    //Negating assertion and soft assertion
   await expect.soft(page.getByText("Sign In")).not.toContainText("In");
   await page.getByText("Sign In", { exact: true }).click();
   //Non -retrying assertion
    const titele= await page.getByRole("heading",{name:"Featured Events"}).textContent();
    expect(titele).toContain("Event");
    

})