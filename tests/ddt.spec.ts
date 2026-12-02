    import {test, expect} from "@playwright/test";
    const searchItem : string[]=["laptop","Gift card","samrtphone","moniter"];
    for(const items of searchItem){
    test(`Search test for ${items}`, async({page})=>{
    
        await page.goto("https://demowebshop.tricentis.com/");
        await page.locator("#small-searchterms").first().fill(items);
        await page.locator('//input[@value="Search"]').click();
         const result1=await expect(page.locator(".product-item")).toBeVisible();
         const result = await page.locator(".product-item").allTextContents();
         console.log("result");
    })
}