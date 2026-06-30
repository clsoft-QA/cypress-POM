// Automatização de testes com Cypress
// Utilizando metodologia POM em cypress
// Claudio Santos 
// 30-06-2026

// Importar as pages

import LoginPage from '../pages/LoginPage'
import InventoryPage from '../pages/InventoryPage'
import CartPage from '../pages/CartPage'
import CheckoutPage from '../pages/CheckoutPage'

beforeEach(() => {
  LoginPage.visit()
})

// Test Case 01

describe('TC 01 - Checkout', () => {
  it('TC-01 Checkout com sucesso', () => {
    LoginPage.login('standard_user', 'secret_sauce')

    InventoryPage.addToCart()
    InventoryPage.openCart()

    CartPage.validatePage()
    CartPage.checkout()

    CheckoutPage.fillInformation('Claudio', 'Santos', '1234-123')
    CheckoutPage.continue()
    CheckoutPage.finish()
    CheckoutPage.validateComplete()
  })
})
