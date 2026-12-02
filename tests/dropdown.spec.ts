import{test} from "@playwright/test";
test("satndard dropdown", async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");
await page.locator("#select3").selectOption({value:"India"})
await page.locator("#select5").selectOption({value:"Karnataka"})
await page.locator('(//select[@class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"])[3]').selectOption({index:2});
})
// test("satndard dropdown", async({page})=>{
// await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1");
// await page.getByTitle("Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",{exact:true}).click();
// await page.keyboard.press("Shift+ArrowDown");
// await page.keyboard.press("Shift+ArrowDown");
// await page.keyboard.press("Shift+ArrowDown");
// await page.keyboard.press("Shift+ArrowDown");
// })
 test.only("custom dropdown", async({page})=>{
    await page.goto("https://www.amazon.in/s?k=shoes&ref=nb_sb_noss");
    await page.locator('#a-dropdown-label').click({force:true});
    await page.locator('//a[@class="a-dropdown-link"]').first().waitFor()
    let option=await page.locator('//a[@class="a-dropdown-link"]').all();
    for(let options of option){
        let text=await options.textContent()
   if (text == "Price: Low to High") {
    await options.click();
    break;
}
    }
 })
  test("auto suggestion dropdown",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.getByPlaceholder('Search Amazon.in',{exact:true}).fill("shoes");
    await page.locator('//div[@role="row"]').first().waitFor();
    let autosuggestion= await page.locator('//div[@role="row"]').first().waitFor(); 

  })