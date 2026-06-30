
class LoginPage {
  selectors = {
    username:     '#user-name',
    password:     '#password',
    loginButton:  '#login-button',
    errorMessage: '[data-test="error"]',  
  }

  visit() {
    cy.visit('https://www.saucedemo.com/')
    cy.url().should('eq', 'https://www.saucedemo.com/')
  }

  login(username, password) {
    if (username) cy.get(this.selectors.username).type(username)
    if (password) cy.get(this.selectors.password).type(password)
    cy.get(this.selectors.loginButton).click()
  }

  validateError() {
    cy.get(this.selectors.errorMessage).should('be.visible')
  }
}

export default new LoginPage()
