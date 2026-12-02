import { Locator } from "@playwright/test";

export async function uploadmultiplefile(
    fileinput:Locator,
    filepath:string[]
){
    await fileinput.setInputFiles(filepath)
}
export async function handledailogs(
    page :Page,
    confir
)