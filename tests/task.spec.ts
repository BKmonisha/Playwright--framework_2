import{Page, test} from "@playwright/test"
test("Login page",async({browser})=>{
const page =await browser.newPage();
await page.goto("https://demoapps.qspiders.com/user-management/login ");
await page.locator('#username').fill("demo");
await page.locator('#password').fill("demo123");
await page.locator('#button-login-submit').click();
})
