// ***********************************************************
// Comprehensive Reusable Methods for Automation Testing
// All common interaction methods for UI elements
// ***********************************************************

/**
 * ============================================================
 * BUTTON & CLICK METHODS
 * ============================================================
 */

/**
 * Click a button element
 * @param {string} locator - Element locator/selector
 * @param {Object} options - Cypress click options
 * @example clickButton('#ho-submitBtn')
 */
export function clickButton(locator, options = {}) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .should('not.be.disabled')
    .click(options)
}

/**
 * Click a link element
 * @param {string} locator - Link locator
 * @example clickLink('#ho-nextPage')
 */
export function clickLink(locator) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .click()
}

/**
 * Generic click element method
 * @param {string} locator - Element locator
 * @param {Object} options - Cypress options
 * @example clickElement('#ho-cancelBtn', { force: true })
 */
export function clickElement(locator, options = {}) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .click(options)
}

/**
 * Double click on element
 * @param {string} locator - Element locator
 * @example doubleClick('#ho-refreshBtn')
 */
export function doubleClick(locator) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .dblclick()
}

/**
 * Right click on element
 * @param {string} locator - Element locator
 * @example rightClick('#ho-contextMenu')
 */
export function rightClick(locator) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .rightclick()
}

/**
 * Click element by visible text
 * @param {string} text - Text to click
 * @example clickByText('Submit')
 */
export function clickByText(text) {
  cy.contains(text).click()
}

/**
 * ============================================================
 * INPUT FIELD METHODS
 * ============================================================
 */

/**
 * Enter text into input field
 * @param {string} locator - Input field locator
 * @param {string} value - Text value to enter
 * @param {boolean} clearFirst - Clear field before typing (default: true)
 * @param {boolean} triggerValidation - Trigger events to fire validation (default: true)
 * @example enterText('#ho-firstName', 'John')
 */
export function enterText(locator, value, clearFirst = true, triggerValidation = true) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .should('not.be.disabled')
  
  if (clearFirst) {
    cy.get(locator).clear().type(value)
  } else {
    cy.get(locator).type(value)
  }
  
  // Trigger validation events (blur, input, change) to fire validation
  if (triggerValidation) {
    cy.get(locator)
      .trigger('input')  // Trigger input event
      .trigger('change') // Trigger change event
      .blur()            // Trigger blur event (moves focus away)
    
    // Small wait to allow validation to process
    cy.wait(100)
  }
}

/**
 * Clear and enter text (explicit clear)
 * @param {string} locator - Input field locator
 * @param {string} value - Text value to enter
 * @example clearAndEnterText('#ho-email', 'test@example.com')
 */
export function clearAndEnterText(locator, value) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(value)
}

/**
 * Enter text with delay between keystrokes
 * @param {string} locator - Input field locator
 * @param {string} value - Text value to enter
 * @param {number} delay - Delay in milliseconds (default: 50)
 * @example enterTextWithDelay('#ho-policyNumber', 'POL123456', 100)
 */
export function enterTextWithDelay(locator, value, delay = 50) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(value, { delay })
}

/**
 * Get input field value
 * @param {string} locator - Input field locator
 * @returns {Cypress.Chainable<string>} Input value
 * @example getInputValue('#ho-firstName').then(value => console.log(value))
 */
export function getInputValue(locator) {
  return cy.get(locator).invoke('val')
}

/**
 * Clear input field
 * @param {string} locator - Input field locator
 * @example clearInput('#ho-comments')
 */
export function clearInput(locator) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .clear()
}

/**
 * Verify input field value
 * @param {string} locator - Input field locator
 * @param {string} expectedValue - Expected value
 * @example verifyInputValue('#ho-firstName', 'John')
 */
export function verifyInputValue(locator, expectedValue) {
  cy.get(locator).should('have.value', expectedValue)
}

/**
 * ============================================================
 * DROPDOWN/SELECT METHODS
 * ============================================================
 */

/**
 * Select option from standard dropdown by value
 * @param {string} locator - Dropdown locator
 * @param {string} optionValue - Option value to select
 * @example selectDropdownOption('#ho-state', 'CA')
 */
export function selectDropdownOption(locator, optionValue) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .select(optionValue, { force: true })
}

/**
 * Select dropdown option by visible text
 * @param {string} locator - Dropdown locator
 * @param {string} optionText - Option text to select
 * @example selectDropdownOptionByText('#ho-state', 'California')
 */
export function selectDropdownOptionByText(locator, optionText) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .select(optionText, { force: true })
}

/**
 * Select dropdown option by index
 * @param {string} locator - Dropdown locator
 * @param {number} index - Option index (0-based)
 * @example selectDropdownOptionByIndex('#ho-state', 2)
 */
export function selectDropdownOptionByIndex(locator, index) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .select(index, { force: true })
}

/**
 * Select from search-dropdown (custom dropdown with search)
 * @param {string} locator - Dropdown locator
 * @param {string} searchText - Text to search and select
 * @example searchAndSelect('#ho-agencydetails', 'ABC Agency')
 */
export function searchAndSelect(locator, searchText) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .click()
  
  // Wait for dropdown to open
  cy.wait(500)
  
  // Type search text
  cy.get(locator).type(searchText)
  
  // Select from dropdown options
  cy.contains(searchText).click()
}

/**
 * Select from API search input (apisearchinput type)
 * @param {string} locator - API search input locator
 * @param {string} searchText - Text to search
 * @param {string} selectOption - Option to select from results
 * @example selectAPISearchInput('#ho-agencydetails', 'ABC', 'ABC Agency Inc')
 */
export function selectAPISearchInput(locator, searchText, selectOption) {
  cy.log(`Selecting from API search input: ${locator} with search text: ${searchText}`)

  // Click on the input field to open dropdown
  cy.get(locator, { timeout: 15000 })
    .should('be.visible')
    .should('not.be.disabled')
    .click({ force: true })

  // Wait for dropdown to initialize
  cy.wait(1000)

  // Find the specific input within the targeted locator
  cy.get(locator).then($el => {
    // Look for input directly within this specific locator element
    const inputInLocator = $el.find('input')

    if (inputInLocator.length > 0) {
      cy.log(`Found input within locator: ${inputInLocator.attr('id') || 'no-id'}`)
      cy.wrap(inputInLocator.first())
        .clear()
        .type(searchText, { delay: 150, force: true })
    } else {
      // If no input in locator, look in parent containers
      const $parent = $el.closest('.custSelect, [class*="select"], [role="combobox"]')
      const inputInParent = $parent.find('input')

      if (inputInParent.length > 0) {
        cy.log(`Found input in parent container: ${inputInParent.attr('id') || 'no-id'}`)
        cy.wrap(inputInParent.first())
          .clear()
          .type(searchText, { delay: 150, force: true })
      } else {
        // Last resort: try typing directly on the locator element
        cy.log('No input found, typing directly on locator element')
        cy.get(locator)
          .click({ force: true })
          .type(searchText, { delay: 150, force: true })
      }
    }
  })

  // Wait for API results - increased timeout for slower responses
  cy.wait(3000)

  // Try multiple strategies to find and click the option
  cy.get('body').then($body => {
    // Strategy 1: Look for React Select options
    const reactSelectOptions = $body.find('[id*="react-select"] [role="option"], .css-1n7v3ny-option, [class*="option"]').filter((i, el) => {
      return el.textContent && el.textContent.includes(selectOption)
    })

    if (reactSelectOptions.length > 0) {
      cy.wrap(reactSelectOptions.first()).click({ force: true })
      cy.log(`Found React Select option for: ${selectOption}`)
      return
    }

    // Strategy 2: Look for exact text match in dropdown options
    const exactMatch = $body.find(`:contains("${selectOption}")`).filter((i, el) => {
      return el.textContent && el.textContent.trim() === selectOption.trim() &&
             (el.matches('[role="option"]') || el.closest('[role="listbox"], [role="menu"]'))
    })

    if (exactMatch.length > 0) {
      cy.wrap(exactMatch.first()).click({ force: true })
      cy.log(`Found exact match for: ${selectOption}`)
      return
    }

    // Strategy 3: Look for partial text match in dropdown options
    const partialMatch = $body.find(`:contains("${selectOption}")`).filter((i, el) => {
      return el.textContent && el.textContent.includes(selectOption) &&
             (el.matches('[role="option"]') || el.closest('[role="listbox"], [role="menu"]'))
    })

    if (partialMatch.length > 0) {
      cy.wrap(partialMatch.first()).click({ force: true })
      cy.log(`Found partial match for: ${selectOption}`)
      return
    }

    // Strategy 4: Look for dropdown list items
    const dropdownOptions = $body.find('[role="option"], .dropdown-item, .menu-item').filter((i, el) => {
      return el.textContent && el.textContent.includes(selectOption)
    })

    if (dropdownOptions.length > 0) {
      cy.wrap(dropdownOptions.first()).click({ force: true })
      cy.log(`Found dropdown option for: ${selectOption}`)
      return
    }
  })

  // Wait for selection to complete
  cy.wait(1500)
}

/**
 * Get selected dropdown option
 * @param {string} locator - Dropdown locator
 * @returns {Cypress.Chainable<string>} Selected option value
 * @example getSelectedOption('#ho-state').then(value => console.log(value))
 */
export function getSelectedOption(locator) {
  return cy.get(locator).invoke('val')
}

/**
 * Verify dropdown option is selected
 * @param {string} locator - Dropdown locator
 * @param {string} expectedValue - Expected selected value
 * @example verifyDropdownOptionSelected('#ho-state', 'CA')
 */
export function verifyDropdownOptionSelected(locator, expectedValue) {
  cy.get(locator).should('have.value', expectedValue)
}

/**
 * ============================================================
 * TOGGLE & CHECKBOX METHODS
 * ============================================================
 */

/**
 * Click toggle button (Yes/No toggle)
 * @param {string} locator - Toggle locator
 * @param {boolean|string} value - Value to set (true/false or 'Yes'/'No')
 * @example clickToggle('#ho-renewalAccount', true)
 * @example clickToggle('#ho-renewalAccount', 'Yes')
 */
export function clickToggle(locator, value) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
  
  // Handle boolean or string values
  const toggleValue = typeof value === 'boolean' 
    ? (value ? 'Yes' : 'No')
    : value
  
  // Find and click the appropriate toggle option
  cy.get(locator).within(() => {
    cy.contains(toggleValue).click()
  })
}

/**
 * Check checkbox
 * @param {string} locator - Checkbox locator
 * @example checkCheckbox('#ho-isPropertyLLC')
 */
export function checkCheckbox(locator) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .check({ force: true })
}

/**
 * Uncheck checkbox
 * @param {string} locator - Checkbox locator
 * @example uncheckCheckbox('#ho-isPropertyLLC')
 */
export function uncheckCheckbox(locator) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .uncheck({ force: true })
}

/**
 * Set checkbox state
 * @param {string} locator - Checkbox locator
 * @param {boolean} checked - Checked state (true/false)
 * @example setCheckboxState('#ho-isPropertyLLC', true)
 */
export function setCheckboxState(locator, checked) {
  if (checked) {
    checkCheckbox(locator)
  } else {
    uncheckCheckbox(locator)
  }
}

/**
 * Verify toggle state
 * @param {string} locator - Toggle locator
 * @param {boolean|string} expectedState - Expected state
 * @example verifyToggleState('#ho-renewalAccount', true)
 */
export function verifyToggleState(locator, expectedState) {
  const expectedValue = typeof expectedState === 'boolean'
    ? (expectedState ? 'Yes' : 'No')
    : expectedState
  
  cy.get(locator).within(() => {
    cy.contains(expectedValue).should('have.class', 'active').or('have.attr', 'checked')
  })
}

/**
 * Verify checkbox checked state
 * @param {string} locator - Checkbox locator
 * @param {boolean} expectedState - Expected checked state
 * @example verifyCheckboxChecked('#ho-isPropertyLLC', true)
 */
export function verifyCheckboxChecked(locator, expectedState) {
  if (expectedState) {
    cy.get(locator).should('be.checked')
  } else {
    cy.get(locator).should('not.be.checked')
  }
}

/**
 * ============================================================
 * DATE PICKER METHODS
 * ============================================================
 */

/**
 * Select date from date picker
 * @param {string} locator - Date picker locator
 * @param {string} date - Date in format MM/dd/yyyy
 * @example selectDate('#ho-applicantDOB', '01/15/1990')
 */
export function selectDate(locator, date) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .click()
  
  // Parse date
  const [month, day, year] = date.split('/')
  
  // Select month
  cy.get('[data-month]').contains(month).click()
  
  // Select day
  cy.get('[data-day]').contains(day).click()
  
  // Select year
  cy.get('[data-year]').contains(year).click()
}

/**
 * Select date using calendar picker
 * @param {string} locator - Date picker locator
 * @param {number} day - Day of month
 * @param {number} month - Month (1-12)
 * @param {number} year - Year
 * @example selectDateByCalendar('#ho-applicantDOB', 15, 1, 1990)
 */
export function selectDateByCalendar(locator, day, month, year) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .click()
  
  // Navigate to correct month/year
  cy.get('.datepicker-month').select(month - 1)
  cy.get('.datepicker-year').select(year.toString())
  
  // Select day
  cy.get(`[data-day="${day}"]`).click()
}

/**
 * Enter date directly in date input (if format allows)
 * @param {string} locator - Date input locator
 * @param {string} date - Date string
 * @example enterDateDirect('#ho-applicantDOB', '01/15/1990')
 */
export function enterDateDirect(locator, date) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(date)
}

/**
 * Get selected date
 * @param {string} locator - Date picker locator
 * @returns {Cypress.Chainable<string>} Selected date
 * @example getSelectedDate('#ho-applicantDOB').then(date => console.log(date))
 */
export function getSelectedDate(locator) {
  return cy.get(locator).invoke('val')
}

/**
 * Verify date value
 * @param {string} locator - Date picker locator
 * @param {string} expectedDate - Expected date
 * @example verifyDate('#ho-applicantDOB', '01/15/1990')
 */
export function verifyDate(locator, expectedDate) {
  cy.get(locator).should('have.value', expectedDate)
}

/**
 * ============================================================
 * TEXTAREA METHODS
 * ============================================================
 */

/**
 * Enter text in textarea
 * @param {string} locator - Textarea locator
 * @param {string} value - Text value
 * @example enterTextarea('#ho-comments', 'This is a comment')
 */
export function enterTextarea(locator, value) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .should('not.be.disabled')
    .clear()
    .type(value)
}

/**
 * Clear and enter text in textarea
 * @param {string} locator - Textarea locator
 * @param {string} value - Text value
 * @example clearAndEnterTextarea('#ho-comments', 'New comment')
 */
export function clearAndEnterTextarea(locator, value) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(value)
}

/**
 * Get textarea value
 * @param {string} locator - Textarea locator
 * @returns {Cypress.Chainable<string>} Textarea value
 * @example getTextareaValue('#ho-comments').then(value => console.log(value))
 */
export function getTextareaValue(locator) {
  return cy.get(locator).invoke('val')
}

/**
 * ============================================================
 * CURRENCY & NUMBER METHODS
 * ============================================================
 */

/**
 * Enter currency value
 * @param {string} locator - Currency input locator
 * @param {string|number} amount - Currency amount
 * @example enterCurrency('#ho-coverageA', '150000')
 * @example enterCurrency('#ho-coverageA', 150000)
 */
export function enterCurrency(locator, amount) {
  const amountStr = typeof amount === 'number' ? amount.toString() : amount
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(amountStr)
}

/**
 * Enter number value
 * @param {string} locator - Number input locator
 * @param {string|number} number - Number value
 * @example enterNumber('#ho-yearBuilt', '1990')
 * @example enterNumber('#ho-yearBuilt', 1990)
 */
export function enterNumber(locator, number) {
  const numberStr = typeof number === 'number' ? number.toString() : number
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(numberStr)
}

/**
 * Verify currency value
 * @param {string} locator - Currency input locator
 * @param {string|number} expectedAmount - Expected amount
 * @example verifyCurrency('#ho-coverageA', '150000')
 */
export function verifyCurrency(locator, expectedAmount) {
  const expectedStr = typeof expectedAmount === 'number' 
    ? expectedAmount.toString() 
    : expectedAmount
  cy.get(locator).should('have.value', expectedStr)
}

/**
 * ============================================================
 * WAIT & VISIBILITY METHODS
 * ============================================================
 */

/**
 * Wait for element to be visible
 * @param {string} locator - Element locator
 * @param {number} timeout - Timeout in milliseconds (default: 10000)
 * @example waitForElement('#ho-submitBtn', 15000)
 */
export function waitForElement(locator, timeout = 10000) {
  cy.get(locator, { timeout }).should('be.visible')
}

/**
 * Wait for element to be visible
 * @param {string} locator - Element locator
 * @param {number} timeout - Timeout in milliseconds (default: 10000)
 * @example waitForElementVisible('#ho-form', 15000)
 */
export function waitForElementVisible(locator, timeout = 10000) {
  cy.get(locator, { timeout }).should('be.visible')
}

/**
 * Wait for element to be clickable
 * @param {string} locator - Element locator
 * @param {number} timeout - Timeout in milliseconds (default: 10000)
 * @example waitForElementClickable('#ho-submitBtn', 15000)
 */
export function waitForElementClickable(locator, timeout = 10000) {
  cy.get(locator, { timeout })
    .should('be.visible')
    .should('not.be.disabled')
}

/**
 * Check if element is visible
 * @param {string} locator - Element locator
 * @returns {Cypress.Chainable<boolean>} Visibility status
 * @example isElementVisible('#ho-submitBtn').then(visible => console.log(visible))
 */
export function isElementVisible(locator) {
  return cy.get(locator).should('be.visible').then(() => true)
    .catch(() => false)
}

/**
 * Check if element is enabled
 * @param {string} locator - Element locator
 * @returns {Cypress.Chainable<boolean>} Enabled status
 * @example isElementEnabled('#ho-submitBtn').then(enabled => console.log(enabled))
 */
export function isElementEnabled(locator) {
  return cy.get(locator).should('not.be.disabled').then(() => true)
    .catch(() => false)
}

/**
 * Check if element is disabled
 * @param {string} locator - Element locator
 * @returns {Cypress.Chainable<boolean>} Disabled status
 * @example isElementDisabled('#ho-disabledField').then(disabled => console.log(disabled))
 */
export function isElementDisabled(locator) {
  return cy.get(locator).should('be.disabled').then(() => true)
    .catch(() => false)
}

/**
 * ============================================================
 * VERIFICATION & ASSERTION METHODS
 * ============================================================
 */

/**
 * Verify element text content
 * @param {string} locator - Element locator
 * @param {string} expectedText - Expected text
 * @example verifyText('#ho-title', 'Policy Details')
 */
export function verifyText(locator, expectedText) {
  cy.get(locator).should('contain', expectedText)
}

/**
 * Verify element text exactly matches
 * @param {string} locator - Element locator
 * @param {string} expectedText - Expected exact text
 * @example verifyExactText('#ho-title', 'Policy Details')
 */
export function verifyExactText(locator, expectedText) {
  cy.get(locator).should('have.text', expectedText)
}

/**
 * Verify label text
 * @param {string} locator - Label locator
 * @param {string} expectedLabel - Expected label text
 * @example verifyLabel('label[for="ho-firstName"]', 'First Name*')
 */
export function verifyLabel(locator, expectedLabel) {
  cy.get(locator).should('contain', expectedLabel)
}

/**
 * Verify error message is displayed
 * @param {string} locator - Error message locator
 * @param {string} expectedMessage - Expected error message
 * @example verifyErrorMessage('.error-message', 'Please enter valid First Name')
 */
export function verifyErrorMessage(locator, expectedMessage) {
  cy.get(locator, { timeout: 5000 })
    .should('be.visible')
    .should('contain', expectedMessage)
}

/**
 * Verify element exists
 * @param {string} locator - Element locator
 * @example verifyElementExists('#ho-form')
 */
export function verifyElementExists(locator) {
  cy.get(locator).should('exist')
}

/**
 * Verify element does not exist
 * @param {string} locator - Element locator
 * @example verifyElementNotExists('#ho-deletedElement')
 */
export function verifyElementNotExists(locator) {
  cy.get(locator).should('not.exist')
}

/**
 * Verify element count
 * @param {string} locator - Element locator
 * @param {number} expectedCount - Expected count
 * @example verifyElementCount('.claim-item', 3)
 */
export function verifyElementCount(locator, expectedCount) {
  cy.get(locator).should('have.length', expectedCount)
}

/**
 * Verify element is visible
 * @param {string} locator - Element locator
 * @example verifyVisible('#ho-submitBtn')
 */
export function verifyVisible(locator) {
  cy.get(locator).should('be.visible')
}

/**
 * Verify element is not visible
 * @param {string} locator - Element locator
 * @example verifyNotVisible('#ho-hiddenElement')
 */
export function verifyNotVisible(locator) {
  cy.get(locator).should('not.be.visible')
}

/**
 * ============================================================
 * NAVIGATION METHODS
 * ============================================================
 */


/**
 * Click next page button
 * @param {string} locator - Next page button locator (optional)
 * @example clickNextPage('#ho-nextPage')
 */
export function clickNextPage(locator = null) {
  if (locator) {
    clickButton(locator)
  } else {
    cy.contains('Next').click()
  }
}

/**
 * Click previous page button
 * @param {string} locator - Previous page button locator (optional)
 * @example clickPreviousPage('#ho-prevPage')
 */
export function clickPreviousPage(locator = null) {
  if (locator) {
    clickButton(locator)
  } else {
    cy.contains('Previous').click()
  }
}

/**
 * Browser back navigation
 * @example goBack()
 */
export function goBack() {
  cy.go('back')
}

/**
 * Browser forward navigation
 * @example goForward()
 */
export function goForward() {
  cy.go('forward')
}

/**
 * ============================================================
 * FORM & MODAL METHODS
 * ============================================================
 */

/**
 * Fill entire form from data object
 * @param {Object} formData - Object with locator as key and value as value
 * @example fillForm({ '#ho-firstName': 'John', '#ho-lastName': 'Doe' })
 */
export function fillForm(formData) {
  Object.keys(formData).forEach(locator => {
    const value = formData[locator]
    
    if (typeof value === 'boolean') {
      setCheckboxState(locator, value)
    } else if (typeof value === 'string' && value.startsWith('select:')) {
      selectDropdownOption(locator, value.replace('select:', ''))
    } else if (typeof value === 'string' && value.startsWith('date:')) {
      selectDate(locator, value.replace('date:', ''))
    } else if (typeof value === 'string' && value.startsWith('toggle:')) {
      clickToggle(locator, value.replace('toggle:', ''))
    } else {
      enterText(locator, value)
    }
  })
}

/**
 * Submit form
 * @param {string} submitButtonLocator - Submit button locator (optional)
 * @example submitForm('#ho-submitBtn')
 */
export function submitForm(submitButtonLocator = null) {
  if (submitButtonLocator) {
    clickButton(submitButtonLocator)
  } else {
    cy.get('form').submit()
  }
}

/**
 * Close modal
 * @param {string} closeButtonLocator - Close button locator (optional)
 * @example closeModal('#ho-closeModal')
 */
export function closeModal(closeButtonLocator = null) {
  if (closeButtonLocator) {
    clickButton(closeButtonLocator)
  } else {
    cy.get('.modal-close, [aria-label="Close"]').first().click()
  }
}

/**
 * Verify modal is open
 * @param {string} modalTitle - Modal title text (optional)
 * @example verifyModalOpen('Add New Endorsement')
 */
export function verifyModalOpen(modalTitle = null) {
  cy.get('.modal, [role="dialog"]').should('be.visible')
  if (modalTitle) {
    cy.contains(modalTitle).should('be.visible')
  }
}

/**
 * Verify modal is closed
 * @example verifyModalClosed()
 */
export function verifyModalClosed() {
  cy.get('.modal, [role="dialog"]').should('not.exist')
}

/**
 * ============================================================
 * DYNAMIC CONTENT METHODS
 * ============================================================
 */

/**
 * Wait for dynamic content to load
 * @param {string} locator - Dynamic content locator
 * @param {number} timeout - Timeout in milliseconds (default: 10000)
 * @example waitForDynamicContent('#ho-quoteLeftDynamicContent')
 */
export function waitForDynamicContent(locator, timeout = 10000) {
  cy.get(locator, { timeout })
    .should('be.visible')
    .should('not.be.empty')
}

/**
 * Verify dynamic content
 * @param {string} locator - Dynamic content locator
 * @param {string} expectedContent - Expected content text
 * @example verifyDynamicContent('#ho-quoteLeftDynamicContent', 'Policy Number')
 */
export function verifyDynamicContent(locator, expectedContent) {
  cy.get(locator).should('contain', expectedContent)
}

/**
 * ============================================================
 * ITERATOR/LIST METHODS
 * ============================================================
 */

/**
 * Click add button in iterator
 * @param {string} iteratorLocator - Iterator container locator
 * @param {string} addButtonLocator - Add button locator (optional)
 * @example clickAddButton('.claimdetails-panel', '+ Add')
 */
export function clickAddButton(iteratorLocator, addButtonLocator = null) {
  if (addButtonLocator) {
    cy.get(iteratorLocator).within(() => {
      cy.get(addButtonLocator).click()
    })
  } else {
    cy.get(iteratorLocator).within(() => {
      cy.contains('+ Add', 'Add').click()
    })
  }
}

/**
 * Click delete button for iterator item
 * @param {string} iteratorLocator - Iterator container locator
 * @param {number} index - Item index (0-based)
 * @example clickDeleteButton('.claimdetails-panel', 0)
 */
export function clickDeleteButton(iteratorLocator, index) {
  cy.get(iteratorLocator).eq(index).within(() => {
    cy.get('.delete-icon, [aria-label="Delete"]').click()
  })
}

/**
 * Get iterator item count
 * @param {string} iteratorLocator - Iterator container locator
 * @returns {Cypress.Chainable<number>} Item count
 * @example getIteratorItemCount('.claimdetails-panel').then(count => console.log(count))
 */
export function getIteratorItemCount(iteratorLocator) {
  return cy.get(iteratorLocator).its('length')
}

/**
 * Fill iterator item with data
 * @param {string} iteratorLocator - Iterator container locator
 * @param {number} index - Item index (0-based)
 * @param {Object} data - Data object with field locators and values
 * @example fillIteratorItem('.claimdetails-panel', 0, { '#ho-claimsDateofLoss': '01/01/2023', '#ho-claimsAmountPaid': '5000' })
 */
export function fillIteratorItem(iteratorLocator, index, data) {
  cy.get(iteratorLocator).eq(index).within(() => {
    Object.keys(data).forEach(locator => {
      const value = data[locator]
      if (typeof value === 'string' && value.startsWith('date:')) {
        selectDate(locator, value.replace('date:', ''))
      } else if (typeof value === 'string' && value.startsWith('select:')) {
        selectDropdownOption(locator, value.replace('select:', ''))
      } else {
        enterText(locator, value)
      }
    })
  })
}

/**
 * ============================================================
 * UTILITY METHODS
 * ============================================================
 */

/**
 * Scroll to element
 * @param {string} locator - Element locator
 * @example scrollToElement('#ho-footer')
 */
export function scrollToElement(locator) {
  cy.get(locator).scrollIntoView()
}

/**
 * Scroll to top of page
 * @example scrollToTop()
 */
export function scrollToTop() {
  cy.window().scrollTo(0, 0)
}

/**
 * Scroll to bottom of page
 * @example scrollToBottom()
 */
export function scrollToBottom() {
  cy.window().scrollTo(0, 'bottom')
}

/**
 * Take screenshot
 * @param {string} name - Screenshot name
 * @example takeScreenshot('home-page')
 */
export function takeScreenshot(name) {
  cy.screenshot(name)
}

/**
 * Get element attribute value
 * @param {string} locator - Element locator
 * @param {string} attribute - Attribute name
 * @returns {Cypress.Chainable<string>} Attribute value
 * @example getElementAttribute('#ho-submitBtn', 'disabled').then(disabled => console.log(disabled))
 */
export function getElementAttribute(locator, attribute) {
  return cy.get(locator).invoke('attr', attribute)
}

/**
 * Get element text content
 * @param {string} locator - Element locator
 * @returns {Cypress.Chainable<string>} Element text
 * @example getElementText('#ho-title').then(text => console.log(text))
 */
export function getElementText(locator) {
  return cy.get(locator).invoke('text')
}

/**
 * Hover over element
 * @param {string} locator - Element locator
 * @example hoverOverElement('#ho-tooltip')
 */
export function hoverOverElement(locator) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .trigger('mouseover')
}

/**
 * ============================================================
 * SPECIAL FIELD METHODS (Based on your locator types)
 * ============================================================
 */

/**
 * Select location with edit (locationwithedit type)
 * @param {string} locator - Location input locator
 * @param {string} address - Address to search
 * @example selectLocationWithEdit('#ho-propertyAddress', '123 Main St, New York, NY 10001')
 */
export function selectLocationWithEdit(locator, address) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .click()
    .type(address)
  
  // Wait for address suggestions
  cy.wait(1000)
  
  // Select first suggestion or click search result
  cy.get('.address-suggestion, .location-result').first().click()
}

/**
 * Select LOB option (lob type)
 * @param {string} locator - LOB selector locator
 * @param {string} lobValue - LOB value (e.g., 'HO3')
 * @example selectLOBOption('#ho-lineofbusiness', 'HO3')
 */
export function selectLOBOption(locator, lobValue) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .click()
  
  // Select LOB option
  cy.contains(lobValue).click()
}

/**
 * Select from button list (buttonlist type)
 * @param {string} locator - Button list container locator
 * @param {string} optionValue - Option value to select
 * @example selectButtonListOption('#ho-claimsDetails', '2')
 */
export function selectButtonListOption(locator, optionValue) {
  cy.get(locator, { timeout: 10000 })
    .should('be.visible')
    .within(() => {
      cy.contains(optionValue).click()
    })
}

/**
 * ============================================================
 * URL & ENVIRONMENT HELPER METHODS
 * ============================================================
 */

/**
 * Get base URL for current environment
 * @returns {string} Base URL
 * @example getBaseUrl() // Returns 'https://qa.example.com'
 */
export function getBaseUrl() {
  return Cypress.config('baseUrl')
}

/**
 * Get environment configuration
 * @returns {Cypress.Chainable<Object>} Environment config object with URL, LOB, credentials
 * @example getEnvConfig().then(config => console.log(config.URL, config.LOB))
 */
export function getEnvConfig() {
  return cy.fixture('../config/env_config.json')
}

/**
 * Get Agent credentials for current environment
 * @returns {Cypress.Chainable<Object>} Object with AgentUsername and AgentPassword
 * @example getAgentCredentials().then(creds => console.log(creds.AgentUsername))
 */
export function getAgentCredentials() {
  return getEnvConfig().then(config => ({
    username: config.AgentUsername,
    password: config.AgentPassword
  }))
}

/**
 * Get UW (Underwriter) credentials for current environment
 * @returns {Cypress.Chainable<Object>} Object with UWUsername and UWPassword
 * @example getUWCredentials().then(creds => console.log(creds.UWUsername))
 */
export function getUWCredentials() {
  return getEnvConfig().then(config => ({
    username: config.UWUsername,
    password: config.UWPassword
  }))
}

/**
 * Navigate to page using base URL
 * @param {string} path - Page path (e.g., '/Quote/Landing')
 * @example navigateToPage('/Quote/Landing')
 */
export function navigateToPage(path) {
  const baseUrl = getBaseUrl()
  const fullUrl = path.startsWith('http') ? path : `${baseUrl}${path}`
  cy.visit(fullUrl)
  cy.wait(1000) // Wait for page load
}

/**
 * ============================================================
 * LOCATOR HELPER METHODS
 * ============================================================
 */

/**
 * Get locator from JSON file by path
 * @param {Object} locators - Locators object from JSON
 * @param {string} path - Path to locator (e.g., 'policyholder.personalDetails.firstName')
 * @returns {string} Locator value
 * @example getLocatorByPath(locators, 'policyholder.personalDetails.firstName')
 */
export function getLocatorByPath(locators, path) {
  const keys = path.split('.')
  let result = locators
  
  for (const key of keys) {
    if (result && result[key]) {
      result = result[key]
    } else {
      throw new Error(`Locator path not found: ${path}`)
    }
  }
  
  // Strictly return locator property - must exist
  if (!result.locator) {
    throw new Error(`Locator property not found at path: ${path}. Found object: ${JSON.stringify(result)}`)
  }
  
  return result.locator
}

/**
 * Load locators from JSON file
 * @param {string} filePath - Path to locator JSON file
 * @returns {Cypress.Chainable<Object>} Locators object
 * @example loadLocators('locators/HO.Quote.Locators.json').then(locators => { ... })
 */
export function loadLocators(filePath) {
  return cy.fixture(filePath)
}

/**
 * ============================================================
 * ERROR HANDLING & RETRY METHODS
 * ============================================================
 */

/**
 * Retry action with exponential backoff
 * @param {Function} action - Action to retry
 * @param {number} maxRetries - Maximum retry attempts (default: 3)
 * @param {number} delay - Initial delay in ms (default: 1000)
 * @example retryWithBackoff(() => clickButton('#ho-submitBtn'), 3, 1000)
 */
export function retryWithBackoff(action, maxRetries = 3, delay = 1000) {
  let retries = 0
  
  const attempt = () => {
    return action().catch(error => {
      if (retries < maxRetries) {
        retries++
        cy.wait(delay * retries)
        return attempt()
      }
      throw error
    })
  }
  
  return attempt()
}

/**
 * ============================================================
 * EXPORT ALL METHODS
 * ============================================================
 */

// Export all methods as a single object for easy import
export default {
  // Button & Click
  clickButton,
  clickLink,
  clickElement,
  doubleClick,
  rightClick,
  clickByText,
  
  // Input Fields
  enterText,
  clearAndEnterText,
  enterTextWithDelay,
  getInputValue,
  clearInput,
  verifyInputValue,
  
  // Dropdown/Select
  selectDropdownOption,
  selectDropdownOptionByText,
  selectDropdownOptionByIndex,
  searchAndSelect,
  selectAPISearchInput,
  getSelectedOption,
  verifyDropdownOptionSelected,
  
  // Toggle & Checkbox
  clickToggle,
  checkCheckbox,
  uncheckCheckbox,
  setCheckboxState,
  verifyToggleState,
  verifyCheckboxChecked,
  
  // Date Picker
  selectDate,
  selectDateByCalendar,
  enterDateDirect,
  getSelectedDate,
  verifyDate,
  
  // Textarea
  enterTextarea,
  clearAndEnterTextarea,
  getTextareaValue,
  
  // Currency & Number
  enterCurrency,
  enterNumber,
  verifyCurrency,
  
  // Wait & Visibility
  waitForElement,
  waitForElementVisible,
  waitForElementClickable,
  isElementVisible,
  isElementEnabled,
  isElementDisabled,
  
  // Verification & Assertion
  verifyText,
  verifyExactText,
  verifyLabel,
  verifyErrorMessage,
  verifyElementExists,
  verifyElementNotExists,
  verifyElementCount,
  verifyVisible,
  verifyNotVisible,
  
  // Navigation
  navigateToPage,
  clickNextPage,
  clickPreviousPage,
  goBack,
  goForward,
  
  // URL & Environment
  getBaseUrl,
  
  // Form & Modal
  fillForm,
  submitForm,
  closeModal,
  verifyModalOpen,
  verifyModalClosed,
  
  // Dynamic Content
  waitForDynamicContent,
  verifyDynamicContent,
  
  // Iterator/List
  clickAddButton,
  clickDeleteButton,
  getIteratorItemCount,
  fillIteratorItem,
  
  // Utility
  scrollToElement,
  scrollToTop,
  scrollToBottom,
  takeScreenshot,
  getElementAttribute,
  getElementText,
  hoverOverElement,
  
  // Special Fields
  selectLocationWithEdit,
  selectLOBOption,
  selectButtonListOption,
  
  // Locator Helpers
  getLocatorByPath,
  loadLocators,
  
  // Error Handling
  retryWithBackoff
}

// Make methods available globally in Cypress (optional)
if (typeof Cypress !== 'undefined') {
  Cypress.ReusableMethods = {
    clickButton,
    enterText,
    selectDropdownOption,
    clickToggle,
    selectDate,
    enterCurrency,
    verifyText,
    fillForm,
    // ... add all methods you want globally available
  }
}
