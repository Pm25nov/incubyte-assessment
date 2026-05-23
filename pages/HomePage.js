class HomePage {
  constructor(page) {
    this.page          = page
    this.registerLink  = page.locator('a:has-text("Register")')
    this.usernameField = page.locator('input[name="username"]')
    this.passwordField = page.locator('input[name="password"]')
    this.loginBtn      = page.locator('input[value="Log In"]')
  }

  async navigate() {
    await this.page.goto(
      'https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC'
    )
  }

  async clickRegister() {
    await this.registerLink.click()
  }

  async login(username, password) {
    await this.usernameField.fill(username)
    await this.passwordField.fill(password)
    await this.loginBtn.click()
  }
}

module.exports = HomePage