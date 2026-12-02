// import{test} from "@playwright/test"
// test("locators",async({page})=>{
//     await page.goto("https://demoqa.com/automation-practice-form ");
//     await page.locator("#firstName").fill("Monisha");
//     await page.locator('[placeholder="Last Name"]').fill("BK");
//     await page.locator("#userEmail").fill("test@gmail.com");
//     await page.locator('[value="Female"]').click;
//     await page.locator("#userNumber").fill("701927789");
//     await page.locator('//input[class="from-control"][type="text"]').fill("01 Oct 2026");
//     await page.locator('//div[@ class="subjects-auto-complete__input-container css-19bb58m"]').fill("PLAywright");
//     await page.locator('["class="form-check-input"]').click;
//     await page.locator("#currentAddress").fill("bengalore");



// })
import { test, expect } from "@playwright/test";

test("DemoQA Form", async ({ page }) => {

    await page.goto("https://demoqa.com/automation-practice-form");

    // First Name
    await page.getByPlaceholder("First Name").fill("Monisha");

    // Last Name
    await page.getByPlaceholder("Last Name").fill("BK");

    // Email
    await page.getByPlaceholder("name@example.com").fill("monisha@gmail.com");

    // Gender
    await page.getByText("Female", { exact: true }).click();

    // Mobile
    await page.getByPlaceholder("Mobile Number").fill("9876543210");

    // Date of Birth
    await page.locator("#dateOfBirthInput").fill("17 Nov 2000");

    // Subjects
    await page.locator("#subjectsInput").fill("Maths");
    await page.keyboard.press("Enter");

    // Hobbies
    await page.getByText("Reading", { exact: true }).click();

    // Address
    await page.getByPlaceholder("Current Address").fill("Bangalore");

    // State
    await page.locator("#state").click();
    await page.getByText("NCR", { exact: true }).click();

    // City
    await page.locator("#city").click();
    await page.getByText("Delhi", { exact: true }).click();

    // Submit
    await page.getByRole("button", { name: "Submit" }).click();

    // Assertion
    await expect(page.getByText("Thanks for submitting the form")).toBeVisible();

});