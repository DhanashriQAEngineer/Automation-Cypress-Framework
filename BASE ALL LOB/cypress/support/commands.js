// ***********************************************
// Custom Cypress Commands
// ***********************************************

/// <reference types="cypress" />

/**
 * Custom command to logout from the application
 * @example cy.logout()
 */
Cypress.Commands.add('logout', () => {
  cy.get('#user-menu-dropdown').click()
  cy.get('#user-logout').click()
  cy.wait(1000)
})

/**
 * Custom command to select option from dropdown
 * @param {string} selector - Dropdown selector
 * @param {string} option - Option value to select
 * @example cy.selectDropdown('#state-dropdown', 'CA')
 */
Cypress.Commands.add('selectDropdown', (selector, option) => {
  cy.get(selector).select(option)
})

/**
 * Custom command to check if element is visible and enabled
 * @param {string} selector - Element selector
 * @example cy.checkElement('#submit-btn')
 */
Cypress.Commands.add('checkElement', (selector) => {
  cy.get(selector).should('be.visible').and('not.be.disabled')
})

/**
 * Custom command to wait for API response
 * @param {string} method - HTTP method
 * @param {string} url - API endpoint
 * @param {string} alias - Alias for the request
 * @example cy.waitForAPI('GET', '/api/quotes', 'getQuotes')
 */
Cypress.Commands.add('waitForAPI', (method, url, alias) => {
  cy.intercept(method, url).as(alias)
  cy.wait(`@${alias}`)
})

/**
 * Custom command to verify notification message
 * @param {string} message - Expected message
 * @param {string} type - Notification type (success, error, warning, info)
 * @example cy.verifyNotification('Quote saved successfully', 'success')
 */
Cypress.Commands.add('verifyNotification', (message, type = 'success') => {
  cy.get(`.notification-${type}`).should('be.visible').and('contain', message)
})

/**
 * Custom command to upload file
 * @param {string} selector - File input selector
 * @param {string} filePath - Path to file
 * @param {string} mimeType - MIME type
 * @example cy.uploadFile('#file-input', 'fixtures/sample.pdf', 'application/pdf')
 */
Cypress.Commands.add('uploadFile', (selector, filePath, mimeType) => {
  cy.get(selector).selectFile(filePath, { force: true })
})

/**
 * Custom command to clear and type text
 * @param {string} selector - Input selector
 * @param {string} text - Text to type
 * @example cy.clearAndType('#username', 'newuser')
 */
Cypress.Commands.add('clearAndType', (selector, text) => {
  cy.get(selector).clear().type(text)
})

/**
 * Custom command to get element by data attribute
 * @param {string} attribute - Data attribute name
 * @param {string} value - Attribute value
 * @example cy.getByData('test-id', 'quote-form')
 */
Cypress.Commands.add('getByData', (attribute, value) => {
  return cy.get(`[data-${attribute}="${value}"]`)
})

/**
 * Custom command to scroll to element
 * @param {string} selector - Element selector
 * @example cy.scrollToElement('#footer')
 */
Cypress.Commands.add('scrollToElement', (selector) => {
  cy.get(selector).scrollIntoView()
})

/**
 * Custom command to wait for page load
 * @example cy.waitForPageLoad()
 */
Cypress.Commands.add('waitForPageLoad', () => {
  cy.window().its('document.readyState').should('eq', 'complete')
})

/**
 * Custom command to set viewport size
 * @param {string} device - Device name (mobile, tablet, desktop)
 * @example cy.setViewport('mobile')
 */
Cypress.Commands.add('setViewport', (device) => {
  const viewports = {
    mobile: { width: 375, height: 667 },
    tablet: { width: 768, height: 1024 },
    desktop: { width: 1920, height: 1080 }
  }
  cy.viewport(viewports[device].width, viewports[device].height)
})
