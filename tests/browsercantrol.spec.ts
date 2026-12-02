import{test,chromium} from"@playwright/test"
test("browser cantrol",async()=>{
    const browser= await chromium.launch();
    const context =await browser.newContext();
    const page =await context.newPage();
    await page.goto("https://www.google.com")
    const viewportsise = await page.viewportSize();
    console.log(viewportsise);
    await page.setViewportSize({width:400,height:600});//set the size of the browser
    const viewportsise1 = await page.viewportSize();//set the size of the browser
    console.log(viewportsise1);
    console.log(await page.title());
    console.log(await page.url());
    console.log(await context.cookies());
    await page.screenshot();
    await page.screenshot({path:"Screenshots/p1.png"})
    await page.close();
    await context.close();
    await browser.close();

})