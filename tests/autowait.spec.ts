import{test,expect} from "@playwright/test"
test("auto wait",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/ ")
     await page.setDefaultTimeout(30000);
    await page.getByLabel("Username",{exact:true}).fill("student");
    await page.getByLabel("Password",{exact:true}).fill("Password123");
    await page.getByRole("button",{name:"Submit"}).click()
})

test("auto wait2",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/ ")
    
    await page.getByLabel("Username",{exact:true}).fill("student",{timeout:10000});
    await page.getByLabel("Password",{exact:true}).fill("Password123");
    await page.getByRole("button",{name:"Submit"}).click()
})