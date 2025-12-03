# Cypress Basic Test

This project contains a basic Cypress end-to-end test as part of a testing assignment.

## Description

The test performs the following actions:
- Visits the Cypress example website (https://example.cypress.io)
- Clicks on the "Commands" link to navigate to another page
- Asserts that the navigation was successful by checking the URL
- Verifies that the expected content is visible on the page

## Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Tests

### Open Cypress Test Runner (Interactive Mode)
```bash
npx cypress open
```
or
```bash
npm run cy:open
```

### Run Tests in Headless Mode
```bash
npm run cy:run
```

## Project Structure

```
Cypress-Test/
├── cypress/
│   └── e2e/
│       └── basic-test.cy.js    # Main test file
├── cypress.config.js            # Cypress configuration
├── package.json                 # Project dependencies
└── README.md                    # This file
```

## Test File

The main test file is located at `cypress/e2e/basic-test.cy.js`

## Dependencies

- Cypress (installed as dev dependency)

## Author

Created for Cypress Testing Assignment
