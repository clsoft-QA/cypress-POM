
class CartPage {
  validatePage() {
    cy.url().should('eq','https://www.saucedemo.com/cart.html')
  }

  checkout() {
    cy.get('#checkout').click()
  }
}

export default new CartPage()
