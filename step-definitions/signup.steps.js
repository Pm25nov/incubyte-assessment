const { Given, When, Then, Before, After } = require('@cucumber/cucumber')
const HomePage     = require('../pages/HomePage')
const RegisterPage = require('../pages/RegisterPage')
const AccountPage  = require('../pages/AccountPage')

Before(async function () {
  await this.openBrowser()
  this.testUser = {
    firstName : 'Prashant',
    lastName  : 'Mehra',
    address   : '12 MG Road',
    city      : 'Delhi',
    state     : 'Delhi',
    zipCode   : '110001',
    phone     : '9876543210',
    ssn       : '123456789',
    username  : 'auto_' + Math.random().toString(36).substr(2, 10),
    password  : 'Test@1234'
  }
})

After(async function () {
  await this.closeBrowser()
})

Given('the user is on the Parabank homepage', async function () {
  const home = new HomePage(this.page)
  await home.navigate()
})

When('the user registers with valid details', async function () {
  const home     = new HomePage(this.page)
  const register = new RegisterPage(this.page)
  await home.clickRegister()
  await register.fillAndSubmit(this.testUser)
  await this.page.waitForTimeout(3000)
  console.log('Registered username:', this.testUser.username)
})

When('the user logs in with the registered credentials', async function () {
  const home = new HomePage(this.page)
  await this.page.goto('https://parabank.parasoft.com/parabank/logout.htm')
  await this.page.waitForTimeout(1000)
  await home.navigate()
  await home.login(this.testUser.username, this.testUser.password)
  await this.page.waitForTimeout(3000)
})

Then('the account balance should be printed to console', async function () {
  const account = new AccountPage(this.page)
  await account.getAndLogBalance()
})