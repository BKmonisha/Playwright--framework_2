import{test,expect} from "@playwright/test"
// test("dailogs",async({page})=>{
//     await page.goto("https://testautomationpractice.blogspot.com/")
//     //await page.locator("#alertBtn").click();
//     await page.getByRole("button",{name:"Simple Alert"}).click();
//     await page.waitForTimeout(5000);
//     await page.getByRole("button",{name:"Confirmation Alert"}).click();
//     await page.waitForTimeout(5000);
//     await page.getByRole("button",{name:"Prompt Alert"}).click();
//     await page.waitForTimeout(5000);
// })
test("dailog1",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.getByRole("button",{name:"Simple Alert"}).click();
    page.once("dialog",async(dialog)=>{
        if(dialog.type()=="alert"){
            await dialog.accept()
        }
        else if(dialog.type()=="conform"){
            await dialog.accept()
            console.log(dialog.message())
        } else
             if(dialog.type()=="prompt"){
            await dialog.accept("Monisha")
            console.log(dialog.message())
        }
    })

await page.getByRole("button",{name:"Confirmation Alert"}).click();
page.once("dialog",async(dialog)=>{
 if(dialog.type()=="alert"){
            await dialog.accept()
        }
        else if(dialog.type()=="conform"){
            await dialog.accept()
            console.log(dialog.message())
        } else
             if(dialog.type()=="prompt"){
            await dialog.accept("Monisha")
            console.log(dialog.message())
        }
    })
    await page.getByRole("button",{name:"Prompt Alert"}).click();
    page.once("dialog",async(dialog)=>{
 if(dialog.type()=="alert"){
            await dialog.accept()
        }
        else if(dialog.type()=="conform"){
            await dialog.accept()
            console.log(dialog.message())
        } else
             if(dialog.type()=="prompt"){
            await dialog.accept("Monisha")
            console.log(dialog.message())
        }
    })

});
