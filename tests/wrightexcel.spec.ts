import {test} from "@playwright/test";
import console from "console";
import excel from "exceljs";
import path from "path" 


test("Wright single data",async()=>{

 let book1 =new excel.Workbook();
 await book1.xlsx.readFile(path.join(__dirname,"../DDT/excelfile.xlsx"))
let sheet=await book1.getWorksheet("Sheet4")
if(!sheet){
    sheet= await book1.addWorksheet("Sheet4");
    sheet.getRow(1).getCell(1).value="Playwright"
    await book1.xlsx.writeFile(path.join(__dirname,"../DDT/excelfile.xlsx"));
}
})
//  test("wright data frm aplication",async({page})=>{
//     await page.goto("https://www.amazon.com/");
//     await page .getByPlaceholder("Search Amazon",{exact:true}).fill("shoes");
//     await page.locator('//div[@class="s-suggestion-container"]').first().waitFor();
//     let alldata=await page.locator('//div[@class="s-suggestion-container"]').allTextContents();

//     console.log(alldata);
//     let book1= new excel.Workbook();
//     await book1.xlsx.readFile(path.join(__dirname,"../DDT/excelfile.xlsx"))
// let sheet=await book1.getWorksheet("Sheet5");
// if(!sheet){
//     sheet= await book1.addWorksheet("Sheet5");
// }
// for(let data of alldata){       
//     let row = alldata.indexOf(data);
//     sheet.getRow(row).getCell(1).value=data;
//     await book1.xlsx.writeFile(path.join(__dirname,"../DDT/excelfile.xlsx"));
// }



 //})
test("Flipcart",async({page})=>{
    await page.goto("https://www.flipkart.com/");
    page.locator('button:has-text("✕")').click();
    //await page .getByPlaceholder("Search for Products, Brands and More",{exact:true}).click();
    await page .getByPlaceholder("Search for Products, Brands and More",{exact:true}).fill("dress");

    await page.locator('//div[@class="wT2Zoz"]').first().waitFor();
    let alldata=await page.locator('//div[@class="wT2Zoz"]').allTextContents();

    console.log(alldata);
//     let book1= new excel.Workbook();
//     await book1.xlsx.readFile(path.join(__dirname,"../DDT/excelfile.xlsx"))
// let sheet=await book1.getWorksheet("Sheet7");
// if(!sheet){
//     sheet= await book1.addWorksheet("Sheet7");
// }
// for(let data of alldata){       
//     let row = alldata.indexOf(data);
//     sheet.getRow(row).getCell(1).value=data;
//     await book1.xlsx.writeFile(path.join(__dirname,"../DDT/excelfile.xlsx"));
// }



 })