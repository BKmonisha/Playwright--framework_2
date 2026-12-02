import {test} from "@playwright/test";
 import login from "../pageobjectmodle/loginpage.page";
 import jsondata from "../DDT/data.json";
 //dairact enetaring data using pom file locators
 test("pom login",async({page})=>{
    let Loginpage= new login(page);
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await Loginpage.txtusername.fill("student");
    await Loginpage.txtpassword.fill("Password123");
    await Loginpage.btnsubmit.click();
 })
 //using a pom method
 test("login using method",async({page})=>{
   let Loginpage= new login(page)
   await Loginpage.loginMethod();
 })
 //using a pom method and entering data like parametrt
 test("test",async({page})=>{
   let Loginpage= new login(page)
   await Loginpage.loginMethod2("https://practicetestautomation.com/practice-test-login/","student","Password123");
 })
 //login using jsondata using json file and pom method
 test("pom+ddt",async({page})=>{
   for(let testdata of jsondata.valid){
 let Loginpage= new login(page)
 await Loginpage.loginMethod2(testdata.url,testdata.username,testdata.password)
   }
 })
 //login using json data with out using pom method

 test.only("pom+ddt login",async({page})=>{
   let LoginPage=new login(page)
   for(let testdata of jsondata.valid){
let url=testdata.url;
let username=testdata.username;
let password =testdata.password;

await page.goto(url);
await LoginPage.txtusername.fill(username);
await LoginPage.txtpassword.fill(password);
await LoginPage.btnsubmit.click();
   }
 })

 test.only("pom+ddt",async({page})=>{
   for(let testdata of jsondata.Invalid){
 let Loginpage= new login(page)
 await Loginpage.loginMethod2(testdata.url,testdata.username,testdata.password)
   }
 })
  