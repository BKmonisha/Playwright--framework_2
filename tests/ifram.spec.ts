import{test,expect} from "@playwright/test"
test('frame',async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/ ");
    let frame=page.frames();
    console.log(frame.length);
    for(let frames of frame){
        console.log(await frames.title())
    }
    //?approch ==1
    const frame1= await page.frameLocator('//frame[@src="frame_1.html"]') ;
     await frame1.locator('//input[@name="mytext1"]').fill("hello")
     // approch 2
     const frame2= await page.locator('//frame[@src="frame_2.html"]').contentFrame();
     await frame2.locator('//input[@name="mytext2"]').fill("hello");

     const frame3=await page.frameLocator('//frame[@src="frame_4.html"]')
     await frame3.locator('//input[@name="mytext4"]').fill("hello");
      const frame4=await page.frameLocator('//frame[@src="frame_5.html"]')
     await frame4.locator('//input[@name="mytext5"]').fill("hello");

})

test.only('nested frsme',async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    const frame5=await page.frameLocator('//frame[@src="frame_3.html"]')
     await frame5.locator('//input[@name="mytext3"]').fill("hello");
     const innerFrame=await frame5.frameLocator('//iframe').locator('//div[@class="AB7Lab Id5V1"]').nth(1)
    await innerFrame.check();
    await expect( innerFrame).toBeChecked();
    //case 2
 
    const innerFrame2 = await frame5.frameLocator('//iframe')
    const innerLocator= await innerFrame2.locator('#i21')
    await innerLocator.check();
     await expect( innerLocator).toBeChecked();
})

