import{Locator, Page} from "@playwright/test"
 class Login{
    page1:Page
    txtusername: Locator
    txtpassword: Locator
    btnsubmit : Locator
        constructor(page:Page){
        this.page1=page
        this.txtusername=page.getByLabel("Username",{exact:true});
        this.txtpassword=page.getByLabel("Password",{exact:true});
        this.btnsubmit= page.getByRole("button",{name:"Submit",exact:true})
    }

 // this make login calss accesaible to typescript file.
 // with that we can import this class into test file 

 async loginMethod(){
     await this. page1.goto("https://practicetestautomation.com/practice-test-login/");
    await this.txtusername.fill("student");
    await this.txtpassword.fill("Password123");
    await this.btnsubmit.click();
 
 }

async loginMethod2(url:any,uesrname:any,password:any){
     await this. page1.goto(url);
    await this.txtusername.fill(uesrname);
    await this.txtpassword.fill(password);
    await this.btnsubmit.click();
}

  }
 export default Login