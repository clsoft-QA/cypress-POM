
// Page Inventorypage
// Para fazer um teste em algum produto especifico
// Basta mudar o selector NOMEPRODUTO 
// Informando seu ID na inspeção da pagina


class InventoryPage {
  selectors = {
    nomeproduto:     "[id*='sauce-labs-bike-light']",
  }
  addToCart() {
    cy.get(this.selectors.nomeproduto).click()
  }

  // aqui nao vai dar certo

  removeFromCart() {
    cy.get(this.selectors.nomeproduto).click()
  }

  openCart() {
    cy.get('.shopping_cart_link').click()
  }

  validatePage() {
    cy.url().should('eq','https://www.saucedemo.com/inventory.html')
  }
}

function addProductToCart(productName) {
  cy.get(`[id="add-to-cart-${productName}"]`).click()
}


// fazer uma funcao para passar a id e ele pesquisar e add to cart


export default new InventoryPage()
