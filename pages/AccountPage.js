class AccountPage {
  constructor(page) {
    this.page         = page
    this.accountTable = page.locator('table#accountTable')
    this.balanceCell  = page.locator(
      'table#accountTable tbody tr:first-child td:nth-child(2)'
    )
  }

  async getAndLogBalance() {
    await this.accountTable.waitFor({ timeout: 15000 })
    const balance = await this.balanceCell.textContent()
    console.log('Account Balance post-login:', balance.trim())
    return balance.trim()
  }
}

module.exports = AccountPage