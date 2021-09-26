/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable {
    /**
     * Login to application
     * @example cy.login('john','pass')
     */
    login (email: string, password: string): void

    /**
     * Logout from application
     * @example cy.login()
     */
    logout (): void
  }
}
