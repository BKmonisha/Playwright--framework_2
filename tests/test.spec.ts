import{test,expect} from "@playwright/test"
//Register to application
test.skip("test",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login ");
    await page.getByText("Register",{exact:true}).click()
    await page.locator('//input[@id="firstName"]').fill("Monisha");
    await page.getByPlaceholder("Last Name",{exact:true}).fill("Kempaih");
    await page.getByPlaceholder("email@example.com").fill("test123@gmail.com");
    await page.getByPlaceholder("enter your number").fill("9856565656");
    await page.locator('select[formcontrolname="occupation"]').selectOption({ label: 'Engineer' });
     
    await page.locator('input[type="radio"][value="Female"]').check();
    await page.locator('input[id="userPassword"]').fill("Monisha@123");
    await page.getByPlaceholder("Confirm Passsword",{exact:true}).fill("Monisha@123")
    await page.locator('//input[@type="checkbox"]').check();
    await page.getByRole('button',{name:"Register"}).click
    }) 
//login to application and palace on order
 test.skip("test2",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login ");
    await page.getByPlaceholder("email@example.com").fill("monishabk352@gmail.com")
    await page.getByPlaceholder("enter your passsword").fill("Monisha@123");
    await page.getByRole('button', { name: 'Login' }).click();
    //await page.locator('input[@id="login"]').click();
    await page.getByRole('button',{name:'Add To Cart'}).nth(1).click();
    await page.locator('//button[@routerlink="/dashboard/cart"]').click();
    //await page.getByRole('button', { name: /Cart/ }).nth(2).click();
    await page.getByRole('button', { name: 'Checkout' }).click();
    await page.getByRole('textbox').nth(1).fill('345');
    await page.getByRole('textbox').nth(2).fill("Axis Bank");
    await page.getByRole('textbox').nth(3).fill("234866");
     const Fill =await page.getByPlaceholder("Select Country")
     await Fill.fill("india");
    await page.getByText('India', { exact: true }).click();
     const placeOrderButton = page.getByText('Place Order', { exact: true });
    await placeOrderButton.dblclick();
    await page.getByRole('button', {name: 'Click To Download Order Details in CSV'}).click();
    await page.getByRole('button', { name: 'Sign Out' }).click();
 })
 //View placed order and taken screenshot 
 test("test3",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login ");
    await page.getByPlaceholder("email@example.com").fill("monishabk352@gmail.com")
    await page.getByPlaceholder("enter your passsword").fill("Monisha@123");
    await page.getByRole('button', { name: 'Login' }).click();
    await page.locator('//button[@routerlink="/dashboard/myorders"]').click();
   await page.getByRole('button', { name: 'View' }).nth(1).click();
     await expect(page.getByText('order summary')).toBeVisible();
     await page.screenshot({path:'Screenshots/order.png',fullPage:true});
     
  

 });