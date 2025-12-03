describe('Basic Cypress Test', () => {
    it('Visits the Cypress example site and navigates to a page', () => {
        // Visit the homepage
        cy.visit('https://example.cypress.io');

        // Click the "Commands" link
        cy.contains('Commands').click();

        // Assert the new URL contains "/commands"
        cy.url().should('include', '/commands');

        // Assert the page contains specific text
        cy.contains('Commands').should('be.visible');
    });
});
