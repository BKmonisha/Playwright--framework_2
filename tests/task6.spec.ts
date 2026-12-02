import{test,expect} from "@playwright/test"
test(" register eventumb",async({page})=>{
  await  page.goto("https://eventhub.rahulshettyacademy.com/login");
  await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/login");
  await expect(page.getByPlaceholder("you@email.com",{exact:true})).toBeVisible();
  await expect(page.getByPlaceholder("••••••33",{exact:true})).toBeVisible({timeout:10000});


});