
class CheckoutPage {
  fillInformation(firstName, lastName, postalCode) {
    cy.get('#first-name').type(firstName)
    cy.get('#last-name').type(lastName)
    cy.get('#postal-code').type(postalCode)
  }

  continue() {
    cy.get('#continue').click()
  }

  finish() {
    cy.get('#finish').click()
  }

  validateComplete() {
    cy.url().should('eq','https://www.saucedemo.com/checkout-complete.html')
    cy.get('.complete-header').should('be.visible')
  }
}

export default new CheckoutPage()
