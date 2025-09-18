describe("Base Test with Webdriver.IO", () => {
  it("should open the homepage and check the title", async () => {
    await browser.url("https://example.com")
    const title = await browser.getTitle()
    expect(title).toBe("Example Domain")
  })
})