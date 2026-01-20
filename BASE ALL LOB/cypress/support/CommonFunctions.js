// ***********************************************************
// Common Functions for Page Interactions
// Utility functions for clicking, entering text, dropdowns, etc.
// ***********************************************************

/**
 * Click element with retry logic
 * @param {string} selector - Element selector
 * @param {Object} options - Cypress options
 */
export function clickElement(selector, options = {}) {
  cy.get(selector, { timeout: 10000 })
    .should('be.visible')
    .should('not.be.disabled')
    .click(options)
}

/**
 * Enter text into input field
 * @param {string} selector - Input selector
 * @param {string} text - Text to enter
 * @param {boolean} clearFirst - Clear field before typing
 */
export function enterText(selector, text, clearFirst = true) {
  if (clearFirst) {
    cy.get(selector).clear().type(text)
  } else {
    cy.get(selector).type(text)
  }
}

/**
 * Select option from dropdown
 * @param {string} selector - Dropdown selector
 * @param {string} option - Option value to select
 */
export function selectDropdownOption(selector, option) {
  cy.get(selector).select(option, { force: true })
}

/**
 * Check checkbox or radio button
 * @param {string} selector - Checkbox/radio selector
 * @param {boolean} check - Check or uncheck
 */
export function checkCheckbox(selector, check = true) {
  if (check) {
    cy.get(selector).check()
  } else {
    cy.get(selector).uncheck()
  }
}

/**
 * Verify element text
 * @param {string} selector - Element selector
 * @param {string} expectedText - Expected text
 */
export function verifyText(selector, expectedText) {
  cy.get(selector).should('contain', expectedText)
}

/**
 * Verify element is visible
 * @param {string} selector - Element selector
 */
export function verifyVisible(selector) {
  cy.get(selector).should('be.visible')
}

/**
 * Verify element is not visible
 * @param {string} selector - Element selector
 */
export function verifyNotVisible(selector) {
  cy.get(selector).should('not.be.visible')
}

/**
 * Wait for element to be visible
 * @param {string} selector - Element selector
 * @param {number} timeout - Timeout in milliseconds
 */
export function waitForElement(selector, timeout = 10000) {
  cy.get(selector, { timeout }).should('be.visible')
}

/**
 * Upload file
 * @param {string} selector - File input selector
 * @param {string} filePath - Path to file
 */
export function uploadFile(selector, filePath) {
  cy.get(selector).selectFile(filePath, { force: true })
}

/**
 * Scroll to element
 * @param {string} selector - Element selector
 */
export function scrollToElement(selector) {
  cy.get(selector).scrollIntoView()
}

/**
 * Get element text
 * @param {string} selector - Element selector
 * @returns {Cypress.Chainable<string>} Element text
 */
export function getElementText(selector) {
  return cy.get(selector).invoke('text')
}

/**
 * Verify URL contains text
 * @param {string} text - Text to verify in URL
 */
export function verifyUrlContains(text) {
  cy.url().should('include', text)
}

/**
 * Fill form fields from object
 * @param {Object} formData - Object with selector as key and value as value
 */
export function fillForm(formData) {
  Object.keys(formData).forEach(selector => {
    const value = formData[selector]
    if (typeof value === 'boolean') {
      checkCheckbox(selector, value)
    } else if (typeof value === 'string' && value.startsWith('select:')) {
      selectDropdownOption(selector, value.replace('select:', ''))
    } else {
      enterText(selector, value)
    }
  })
}

/**
 * Wait for API call
 * @param {string} method - HTTP method
 * @param {string} url - API URL pattern
 * @param {string} alias - Alias for the request
 */
export function waitForAPI(method, url, alias) {
  cy.intercept(method, url).as(alias)
  cy.wait(`@${alias}`)
}

/**
 * Verify notification message
 * @param {string} message - Expected message
 * @param {string} type - Notification type (success, error, warning, info)
 */
export function verifyNotification(message, type = 'success') {
  cy.get(`.notification-${type}`)
    .should('be.visible')
    .should('contain', message)
}

/**
 * Load locators from JSON file
 * @param {string} filePath - Path to locator JSON file
 * @returns {Cypress.Chainable<Object>} Locators object
 */
export function loadLocators(filePath) {
  return cy.fixture(filePath)
}

/**
 * Visit application URL from env_config.json
 * Loads environment configuration and visits the URL based on env setting
 * @example visitApplicationUrl()
 */
export function visitApplicationUrl() {
  cy.fixture('../config/env_config.json').then((config) => {
    const envName = config.env
    
    if (!envName) {
      throw new Error('env property not found in env_config.json')
    }
    
    const envConfig = config[envName]
    
    if (!envConfig) {
      throw new Error(`Environment '${envName}' not found in env_config.json`)
    }
    
    if (!envConfig.URL) {
      throw new Error(`URL not found for environment '${envName}' in env_config.json`)
    }
    
    let url = envConfig.URL
    
    // Ensure URL always uses HTTPS
    if (url.startsWith('http://')) {
      url = url.replace('http://', 'https://')
    }
    if (!url.startsWith('https://')) {
      url = `https://${url}`
    }
    
    // Visit application URL
    cy.visit(url, {
      timeout: 120000,
      failOnStatusCode: false
    })
    
    // Wait for body to be visible (simpler check)
    cy.get('body', { timeout: 30000 }).should('be.visible')
  })
}

// Make functions available globally in Cypress
if (typeof Cypress !== 'undefined') {
  Cypress.CommonFunctions = {
    clickElement,
    enterText,
    selectDropdownOption,
    checkCheckbox,
    verifyText,
    verifyVisible,
    verifyNotVisible,
    waitForElement,
    uploadFile,
    scrollToElement,
    getElementText,
    verifyUrlContains,
    fillForm,
    waitForAPI,
    verifyNotification,
    loadLocators,
    visitApplicationUrl
  }
}

