export {}

describe('ACME Page Auth', () => {
  it('should login and logout', () => {
    cy.login("admin", "admin")
    cy.logout()
  });

  it('should match snapshots', () => {
    cy.login("admin", "admin")
    cy.matchImageSnapshot('logged-in');
    cy.logout()
    cy.matchImageSnapshot('login-form');
  });
})
