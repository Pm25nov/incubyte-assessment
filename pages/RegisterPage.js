class RegisterPage {
  constructor(page) {
    this.page        = page
    this.firstName   = page.locator('input[id="customer.firstName"]')
    this.lastName    = page.locator('input[id="customer.lastName"]')
    this.address     = page.locator('input[id="customer.address.street"]')
    this.city        = page.locator('input[id="customer.address.city"]')
    this.state       = page.locator('input[id="customer.address.state"]')
    this.zipCode     = page.locator('input[id="customer.address.zipCode"]')
    this.phone       = page.locator('input[id="customer.phoneNumber"]')
    this.ssn         = page.locator('input[id="customer.ssn"]')
    this.username    = page.locator('input[id="customer.username"]')
    this.password    = page.locator('input[id="customer.password"]')
    this.confirmPass = page.locator('input[id="repeatedPassword"]')
    this.registerBtn = page.locator('input[value="Register"]')
  }

  async fillAndSubmit(data) {
    await this.firstName.click()
    await this.firstName.type(data.firstName)
    await this.lastName.click()
    await this.lastName.type(data.lastName)
    await this.address.click()
    await this.address.type(data.address)
    await this.city.click()
    await this.city.type(data.city)
    await this.state.click()
    await this.state.type(data.state)
    await this.zipCode.click()
    await this.zipCode.type(data.zipCode)
    await this.phone.click()
    await this.phone.type(data.phone)
    await this.ssn.click()
    await this.ssn.type(data.ssn)
    await this.username.click()
    await this.username.type(data.username)
    await this.page.waitForTimeout(500)
    await this.password.click()
    await this.password.type(data.password)
    await this.page.waitForTimeout(500)
    await this.confirmPass.click()
    await this.confirmPass.type(data.password)
    await this.page.waitForTimeout(1000)
    await this.registerBtn.click()
  }
}

module.exports = RegisterPage