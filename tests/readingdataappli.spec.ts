import {test,expect} from "@playwright/test";
import {log} from "console"
import excel from "exceljs"
import{link} from "fs"
import path from "path"
 test("read data from exxle using real application example",async({page})=>{
     let book= new excel.Workbook();
        await book.xlsx.readFile(path.join(__dirname,"../DDT/excelfile.xlsx"));
        let sheet = await book.getWorksheet("Sheet3");
        let header=sheet!.getRow(1).values as string[];
        console.log(header);
        let alldata:any[]=[]; //? beacause we want to store the allthe data retrive from excel in the array
        
    for(let row = 2 ; row<= sheet!.actualRowCount; row++)
    {
     let url = sheet!.getRow(row).getCell(header.indexOf("URL")).toString();
     let username = sheet!.getRow(row).getCell(header.indexOf("username")).toString();
     let password = sheet!.getRow(row).getCell(header.indexOf("password")).toString();

    alldata.push({
    link:url,
    user: username,
    pass: password

    })
    
    for(let data of alldata){
      await page.goto(data.link);
      await page.getByLabel("Username",{exact:true}).fill(data.user);
      await page.getByLabel("Password",{exact:true}).fill(data.pass);
      await page.getByRole("button",{name:"Submit"}).click();
      await page.waitForTimeout(1000);
    }
    }
}) 
 