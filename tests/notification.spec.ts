import {test, expect} from "@playwright/test"
test("",async({browser})=>{
    let context=await browser.newContext({permissions:["notifications","camera"]});
    let page= await context.newPage();
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0");
    await page.getByRole("button",{name:"Notification"}).click();
    //await page.waitForTimeout(3000);
    let result =await page.evaluate(()=>{
        return Notification.requestPermission();

    })
    console.log(result);
     await context.clearPermissions();
     let result1=await page.evaluate(()=>{
        return Notification.requestPermission();

    })
    console.log(result1);
})