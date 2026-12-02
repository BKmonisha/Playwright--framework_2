import{test,expect} from "@playwright/test"
 test("window handle", async({browser})=>{
    let context = await browser.newContext();
    let page =await context.newPage();
    await page.goto("https://www.flipkart.com/search?q=Mobile&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off");
    await page.getByText("BOLTT EVO (Arctic White, 64 GB)",{exact:true}).click();
    await page.waitForTimeout(10000);
//      let page2 =await context.newPage();
// await page2.goto("")

 })
 

test.only("Handle new windows", async ({ page }) => {

    await page.goto("https://demoqa.com/browser-windows");

    const newWindows = page.waitForEvent("popup");

    await page.getByText("New Window", { exact: true }).click();

    const page2 = await newWindows;

    console.log(await page2.locator("#sampleHeading").innerText());

    await expect(page2.locator("#sampleHeading"))
        .toHaveText("This is a sample page");

});


test("Flipkart example", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://www.flipkart.com/");

    await page.locator('(//input[@class="nw1UBF v1zwn26"])[1]').fill("shoes");

    await page.locator('//button[@class="XFwMiH" and @type="submit"]/*[name()="svg"]').click();

    const newTab = page.waitForEvent("popup");

    await page.locator('(//img[@class="MZekss"])[1]').click();

    const page2 = await newTab;

    // Work with the newly opened tab
    console.log(await page2.title());

});