// ***********************************************************
// Global support file for Cypress E2E tests
// This file is processed and loaded automatically before test files
// ***********************************************************

// Import commands
import './commands'

// Import utility functions
import './CommonFunctions'
import './RandomTestDataGenerator'
import './ReusableMethods'

// Before hook - runs before all tests
before(() => {
  // Set default viewport
  cy.viewport(1920, 1080)
})

// Before each test hook
beforeEach(() => {
  // Intercept HTTP redirects and convert them to HTTPS
  cy.intercept('**', (req) => {
    if (req.url.startsWith('http://')) {
      req.url = req.url.replace('http://', 'https://')
    }
    req.continue((res) => {
      if (res.headers && res.headers.location && res.headers.location.startsWith('http://')) {
        res.headers.location = res.headers.location.replace('http://', 'https://')
      }
    })
  })
})

// After each test hook
afterEach(() => {
  // Take screenshot on failure
  if (Cypress.currentTest.state === 'failed') {
    cy.screenshot(`failed-${Cypress.currentTest.title}`, {
      capture: 'viewport'
    })
  }
})

// After hook - runs after all tests
after(() => {
  // Cleanup tasks if needed
  cy.log('All tests completed')
})

// Handle uncaught exceptions
Cypress.on('uncaught:exception', (err, runnable) => {
  // Prevent Cypress from failing the test on uncaught exceptions
  // Return false to prevent the error from failing the test
  if (err.message.includes('ResizeObserver loop limit exceeded')) {
    return false
  }
  // Return true to fail the test on other exceptions
  return true
})