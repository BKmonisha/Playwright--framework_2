import { test, expect } from "@playwright/test";

test("Handling downloaded files", async ({ page }) => {

    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");

    await page.getByPlaceholder("Enter text here", { exact: true })
        .fill("my downloaded file");

    await page.locator("#fileName").fill("newfile.txt");

    const [downloadfile] = await Promise.all([

        page.waitForEvent("download"),

        page.getByRole("button", {
            name: "Download",
            exact: true
        }).click()

    ]);

    // Save downloaded file
    await downloadfile.saveAs("downloads/" + downloadfile.suggestedFilename());

});