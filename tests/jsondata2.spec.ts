
import {test,expect} from "@playwright/test"
import fs from "fs";
const data ="playwright-report\DDT\jsondata2.json";
const logindata:any= JSON.parse(fs.readFileSync(data, "utf-8"));
 test.describe("json ddt",()=>{
    for(const{Username,Password} of logindata){
        

    }

 })