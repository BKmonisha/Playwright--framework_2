import{test, chromium} from "@playwright/test"
test("3browsercontext",async()=>{
    const browser= await chromium.launch();
    const context1=await browser.newContext();
    const page1=await context1.newPage();
    await page1.goto("https://google.com");
    const context2=await browser.newContext();
    const page2=await context1.newPage();
    await page2.goto("https://amazon.com");
    const context3=await browser.newContext();
    const page3=await context1.newPage();
    await page3.goto("https://flipkart.com");
    page1.screenshot({path:"screenshot1/bro1.png"});
    page2.screenshot({path:"screenshot1/bro2.png"});
    page3.screenshot({path:"screenshot1/bro3.png"});

    await browser.close();


})