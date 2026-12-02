import {test} from "@playwright/test";
import demo from "../pageobjectmodle/demoQA.page";
 test("demo1",async({page})=>{
    let data=new demo(page)
    await page.goto("https://demoqa.com/automation-practice-form");
    await data.Fist_Name.fill("Monisha");
    await data.Last_Name.fill("BK");
    await data.Email.fill("monisha@gmail.com");
    await data.Gender.click();
    await data.Mobile.fill("789072902");
    await data.Date_of_birth.click();
    await data.Subject.fill("Maths")
    await page.keyboard.press("Enter");
    await data.Hobbies.click();
    await data.Currentadd.fill("Bengalure")
    await data.State.click();
    await data.dropdown.click();
    await data.city.click();
    await data.dropdown2.click();
    await data.submit.click();
 })