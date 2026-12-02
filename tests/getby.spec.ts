import {test} from "@playwright/test"
test("getby_methods",async({page})=>{
    await page.goto("https://eventhub.rahulshettyacademy.com/login ");
    await page.getByLabel('Email',{exact:true}).fill("test45@gmail.com");
    await page.getByPlaceholder('••••••').fill("Monisha@123");
    await page.getByRole("button",{name:"Sign In"}).click();
    await page.getByTestId("nav-events").click();
    await page.getByTestId("book-now-btn").nth(1).click();
    await page.getByRole("button",{name:"+"}).click();
    await page.getByPlaceholder("Your full name",{exact:true}).fill("Monisha");
    await page.getByPlaceholder("Email").fill("tester@gmail.com")
    await page.getByPlaceholder("+91 98765 43210",{exact:true}).fill("3434335673");
    //await page.getByPlaceholder("Email",{exact:true}).fill("tester@gmail.com")
    await page.getByRole("button",{name:"Confirm Booking"}).click();
    await page.getByTestId("nav-bookings").click();
    await page.getByRole("button",{name:"Cancel Booking"}).nth(0).click();
    await page.getByRole("button",{name:"Yes, cancel it"}).click();
    await page.getByRole("button",{name:"Logout"}).click();
    

});