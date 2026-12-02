import { test, expect } from "@playwright/test";
import path from "path";
import { uploadmultiplefile } from "../utilities/playwrightutilities";

let multiplefilepath = [
    path.join(__dirname, "../uplode_file/Monisha 12.txt"),
    path.join(__dirname, "../upload_files/Monisha 123.txt")
];

test("upload multiple files", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const inputlocator = page.locator("#singleFileInput");

    await uploadmultiplefile(inputlocator, multiplefilepath);

});