import{test,expect} from "@playwright/test"
test(" register eventumb",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/ ")
    await page.getByPlaceholder("Enter Name").fill("Monisha")
    await page.locator('#email').fill("monishabk352@gamil.com")
    await page.getByPlaceholder('Enter Phone').fill("578935478")
    await page.locator('#textarea').fill("Karnatka");
    await page.locator('#female').click();
    await page.locator('#sunday').check();
    await page.locator('#wednesday').check();
    await page.locator('#country').selectOption({value:"india"});
    await page.getByLabel('Colors:').selectOption('red');
    await page.getByLabel('Colors:').selectOption('white');
    await page.getByLabel('Sorted List:').selectOption('cat');
    await page.getByLabel('Sorted List:').selectOption('cheetah');
    await page.locator('#datepicker').click();
     await page.getByRole('link', { name: '30' }).click();
    await page.locator('#txtDate').click();
   await page.getByRole('link', { name: '31' }).click();
 let startDate = page.getByPlaceholder("Start Date");
await startDate.click();
await startDate.press("ArrowLeft");
await startDate.press("ArrowLeft");
await startDate.pressSequentially("29-10-2026");
 let endDate = page.getByPlaceholder("End Date");
await endDate.click();
await endDate.press("ArrowLeft");
await endDate.press("ArrowLeft");
await endDate.pressSequentially("30-10-2026");
    await page.locator('//button[@class="submit-btn"]').click();
});