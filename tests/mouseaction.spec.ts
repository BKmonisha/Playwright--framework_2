import { test,expect } from "@playwright/test";
test("Mouse action",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=0")
    await page.locator('#circle').hover();
    await page.mouse.down();
    await page.mouse.up();
      await page.locator('#circle').click({delay:5000})
    
})
test.only("move ,boundingbox", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/mousehover?sublist=0");

    // boundingBox() returns the position and size of a web element.
    // The size is represented using X and Y coordinates, width, and height.

    let box = await page.locator(".w-6.h-6.mt-4.absolute.ml-72.cursor-pointer").boundingBox();
    console.log(box);

    // move() means moving the mouse pointer from its current position
    // to a specified location or web element.

    await page.locator(".w-6.h-6.mt-4.absolute.ml-72.cursor-pointer").hover();
    await page.mouse.move(734.984375, 248.46875);
});