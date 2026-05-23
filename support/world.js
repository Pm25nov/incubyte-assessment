const { setWorldConstructor, World, setDefaultTimeout } = require('@cucumber/cucumber')
const { chromium } = require('playwright')

setDefaultTimeout(60 * 1000)

class CustomWorld extends World {
  async openBrowser() {
    this.browser = await chromium.launch({ headless: false, slowMo: 50 })
    this.context = await this.browser.newContext()
    this.page    = await this.context.newPage()
  }

  async closeBrowser() {
    await this.browser.close()
  }
}

setWorldConstructor(CustomWorld)