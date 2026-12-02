import{test} from "@playwright/test";
import { readJson } from "../utilities/jsonutilities";
let data=readJson("C:/Users/Darshan/Desktop/playwright_1/DDT/data.json");
let data2 =readJson("C:/Users/Darshan/Desktop/playwright_1/DDT/demo.json");
test("json",async()=>{
    console.log(data.valid);
    console.groupCollapsed(data2);
})