import path from "node:path"

const __dirname = path.resolve()
const appDir = path.join(__dirname, "app")
const appHTMLFile = path.join(appDir, "index.html")

describe("Base App Test", () => {
  it("should open the homepage and check the title", async () => {
    await browser.url(`file://${appHTMLFile}`)
    const title = await browser.getTitle()
    expect(title).toBe("Login Demo")
  })
  it("should fill the login form and reach error", async () => {
    await browser.url(`file://${appHTMLFile}`)
    const usernameInput = $("input#username")
    const passwordInput = $("input#password")
    const submitButton = $("button#submit")
    await usernameInput.setValue("testuser")
    await passwordInput.setValue("usertest")
    await submitButton.click()
    const error = $("#error-msg")
    await error.waitForDisplayed({ timeout: 5000 })
  })
  it("should fill the login form and reach profile", async () => {
    await browser.url(`file://${appHTMLFile}`)
    const usernameInput = $("input#username")
    const passwordInput = $("input#password")
    const submitButton = $("button#submit")
    await usernameInput.setValue("testuser")
    await passwordInput.setValue("testuser")
    await submitButton.click()
    const profile = $("#profile")
    await profile.waitForDisplayed({ timeout: 5000 })
  })
})