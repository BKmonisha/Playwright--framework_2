import{Locator, Page} from "@playwright/test"
class demo1{
    page2:Page;
   Fist_Name :Locator
   Last_Name :Locator
   Email:Locator
   Gender :Locator
   Mobile :Locator
   Date_of_birth: Locator
   Subject:Locator
   Hobbies:Locator
   Currentadd:Locator
   State:Locator
   dropdown:Locator
   city:Locator
   dropdown2:Locator
   submit:Locator

   
   constructor(page:Page){
    this.page2=page;
    this.Fist_Name=page.locator("#firstName")
    this.Last_Name= page.locator('[placeholder="Last Name"]')
    this.Email= page.locator("#userEmail")
    this.Gender= page.locator("#gender-radio-1")
    this.Mobile=page.getByPlaceholder("Mobile Number",{exact:true});
    this.Date_of_birth=page.locator("#dateOfBirthInput");
    this.Subject=page.locator("#subjectsInput");
    this.Hobbies=page.getByText("Reading", { exact: true });
    this.Currentadd=page.getByPlaceholder("Current Address",{exact:true});
    this.State=page.locator("#state")
     this.dropdown=page.getByText("NCR", { exact: true });
     this.city=page.locator("#city");
     this.dropdown2=page.getByText("Delhi", { exact: true })
     this.submit=page.getByRole("button", { name: "Submit" });
   }
    
async register(){
    
}


}
export default demo1;