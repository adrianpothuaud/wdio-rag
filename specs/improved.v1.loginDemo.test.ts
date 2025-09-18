import path from "path"

import { appHTMLFile } from "src/constants"
import { clickElement, inputText, waitFor } from "src/methods"

describe("Base App Test", () => {
  it("should fill the login form and reach error", async () => {
    await browser.url(`file://${path.resolve(appHTMLFile)}`)
    await inputText("Username Input Field", "usertest")
    await inputText("Password Input Field", "testuser")
    await clickElement("Submit Button")
    await waitFor("Error Message is Displayed")
  })
  it("should fill the login form and reach profile", async () => {
    await browser.url(`file://${appHTMLFile}`)
    await inputText("Username Input Field", "usertest")
    await inputText("Password Input Field", "usertest")
    await clickElement("Submit Button")
    await waitFor("User Profile is Displayed")
  })
})