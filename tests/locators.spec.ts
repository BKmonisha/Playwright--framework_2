// import{test} from"@playwright/test"
// test("locators", async({page})=>{
// await page.goto("https://practicetestautomation.com/practice-test-login/");
// await page.locator('input#username').fill("student");
// await page.locator('input#password').fill("Password123");
// await page.locator('button#submit').click;
// });

import{test} from"@playwright/test"
test("locators", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/login ");
    await page.locator('[type="email"]').fill("test@gmail.com");
    await page.locator("input#password"). fill("123456");
    await page.locator('[type="submit"]').click;

})