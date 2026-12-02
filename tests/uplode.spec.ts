import { test, expect } from "@playwright/test";
import path from "path";

test("upload", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("#singleFileInput").setInputFiles(
        path.join(__dirname, "../uplode_file/Monisha 12.txt")
    );

    await page.locator("#singleFileForm button").click();
    //await page.locator("#singleFileInput").setInputFiles("C:\Users\Darshan\Downloads\Monisha 123.txt");

});

