import {test,expect} from "@playwright/test"
import fs from "fs"
const jsonPath ="DDT/jsondata.json";
const logindata:any= JSON.parse(fs.readFileSync(jsonPath, "utf-8"));