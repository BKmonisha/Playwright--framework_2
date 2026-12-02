// import{test} from "@playwright/test"
// test(" register eventumb",async({page})=>{
//     await page.goto("https://eventhub.rahulshettyacademy.com/login");
//    // await page.locator('//a[contains(text(),"Register")]').click();
//    await page.locator('//a[@class="text-indigo-600 hover:underline font-medium"]').click();
//     await page.locator('//input[@id="register-email"]').fill("test45@gmail.com");
//     await page.locator('//input[@id="register-password"]').fill("Monisha@345");
//     await page.locator('//input[@placeholder="Repeat your password"]').fill("Monisha@345");
//     await page.locator('//button[contains(text(),"Create Account")]').click();


// })

import{test} from "@playwright/test"
test(" register eventumb",async({page})=>{
  await page.goto("https://eventhub.rahulshettyacademy.com/login");
  await page.locator('//input[@id="email"]').fill("test45@gmail.com");
  await page.locator('//input[@type="password"]').fill("Monisha@345")
  await page.locator('//button[contains(text(),"Sign In")]').click();
  //await page.locator('//span[contains(text(),"Browse Events →")]').click();
  await page.locator('//button[@aria-label="Toggle menu"]').click();


});