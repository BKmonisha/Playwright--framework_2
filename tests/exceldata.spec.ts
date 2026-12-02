import{test} from "@playwright/test"
import excel from "exceljs"
import path from "path"
 test("Reading single data from excel",async()=>{
    let book= new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname,"../DDT/excelfile.xlsx"));
    let sheet = await book.getWorksheet("Sheet1");
    let data = await sheet?.getRow(1).getCell(1).toString();
    let data1 = await sheet?.getRow(2).getCell(1).toString();
    console.log(data);
     console.log(data1);
 })
 test("read multiple data",async()=>{
   let book= new excel.Workbook();
   await book.xlsx.readFile(path.join(__dirname,"../DDT/excelfile.xlsx"));
   let sheet = await book.getWorksheet("Sheet2");
   for(let row=1; row<=sheet!.actualRowCount; row++){
      for(let col=1; col<=sheet!.actualColumnCount; col++){
         let data=await sheet?.getRow(row).getCell(col).toString();
         console.log(data);
      }
   }
 })