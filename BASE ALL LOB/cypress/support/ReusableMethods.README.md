# Reusable Methods Documentation

## Overview
This file contains comprehensive reusable methods for automation testing with Cypress. All methods are designed to work with your locator structure and provide consistent, maintainable test code.

## Import Methods

### Option 1: Import specific methods
```javascript
import {
  enterText,
  clickButton,
  selectDropdownOption,
  clickToggle
} from '../support/ReusableMethods'
```

### Option 2: Import default object
```javascript
import ReusableMethods from '../support/ReusableMethods'

// Usage
ReusableMethods.enterText('#ho-firstName', 'John')
ReusableMethods.clickButton('#ho-submitBtn')
```

### Option 3: Use globally (after import in e2e.js)
```javascript
// Methods are available globally via Cypress.ReusableMethods
Cypress.ReusableMethods.enterText('#ho-firstName', 'John')
```

## Method Categories

### 1. Button & Click Methods
- `clickButton(locator, options)` - Click a button
- `clickLink(locator)` - Click a link
- `clickElement(locator, options)` - Generic click
- `doubleClick(locator)` - Double click
- `rightClick(locator)` - Right click
- `clickByText(text)` - Click by visible text

### 2. Input Field Methods
- `enterText(locator, value, clearFirst)` - Enter text
- `clearAndEnterText(locator, value)` - Clear and enter
- `enterTextWithDelay(locator, value, delay)` - Type with delay
- `getInputValue(locator)` - Get input value
- `clearInput(locator)` - Clear input
- `verifyInputValue(locator, expectedValue)` - Verify value

### 3. Dropdown/Select Methods
- `selectDropdownOption(locator, optionValue)` - Select by value
- `selectDropdownOptionByText(locator, optionText)` - Select by text
- `selectDropdownOptionByIndex(locator, index)` - Select by index
- `searchAndSelect(locator, searchText)` - Search and select
- `selectAPISearchInput(locator, searchText, selectOption)` - API search input
- `getSelectedOption(locator)` - Get selected option
- `verifyDropdownOptionSelected(locator, expectedValue)` - Verify selection

### 4. Toggle & Checkbox Methods
- `clickToggle(locator, value)` - Click toggle (true/false or 'Yes'/'No')
- `checkCheckbox(locator)` - Check checkbox
- `uncheckCheckbox(locator)` - Uncheck checkbox
- `setCheckboxState(locator, checked)` - Set checkbox state
- `verifyToggleState(locator, expectedState)` - Verify toggle state
- `verifyCheckboxChecked(locator, expectedState)` - Verify checkbox

### 5. Date Picker Methods
- `selectDate(locator, date)` - Select date (MM/dd/yyyy)
- `selectDateByCalendar(locator, day, month, year)` - Select via calendar
- `enterDateDirect(locator, date)` - Enter date directly
- `getSelectedDate(locator)` - Get selected date
- `verifyDate(locator, expectedDate)` - Verify date

### 6. Textarea Methods
- `enterTextarea(locator, value)` - Enter text in textarea
- `clearAndEnterTextarea(locator, value)` - Clear and enter
- `getTextareaValue(locator)` - Get textarea value

### 7. Currency & Number Methods
- `enterCurrency(locator, amount)` - Enter currency value
- `enterNumber(locator, number)` - Enter number
- `verifyCurrency(locator, expectedAmount)` - Verify currency

### 8. Wait & Visibility Methods
- `waitForElement(locator, timeout)` - Wait for element
- `waitForElementVisible(locator, timeout)` - Wait for visible
- `waitForElementClickable(locator, timeout)` - Wait for clickable
- `isElementVisible(locator)` - Check visibility
- `isElementEnabled(locator)` - Check enabled
- `isElementDisabled(locator)` - Check disabled

### 9. Verification Methods
- `verifyText(locator, expectedText)` - Verify text content
- `verifyExactText(locator, expectedText)` - Verify exact text
- `verifyLabel(locator, expectedLabel)` - Verify label
- `verifyErrorMessage(locator, expectedMessage)` - Verify error
- `verifyElementExists(locator)` - Verify exists
- `verifyElementNotExists(locator)` - Verify not exists
- `verifyElementCount(locator, expectedCount)` - Verify count
- `verifyVisible(locator)` - Verify visible
- `verifyNotVisible(locator)` - Verify not visible

### 10. Navigation Methods
- `navigateToPage(url)` - Navigate to URL
- `clickNextPage(locator)` - Click next page
- `clickPreviousPage(locator)` - Click previous page
- `goBack()` - Browser back
- `goForward()` - Browser forward

### 11. Form & Modal Methods
- `fillForm(formData)` - Fill entire form
- `submitForm(submitButtonLocator)` - Submit form
- `closeModal(closeButtonLocator)` - Close modal
- `verifyModalOpen(modalTitle)` - Verify modal open
- `verifyModalClosed()` - Verify modal closed

### 12. Dynamic Content Methods
- `waitForDynamicContent(locator, timeout)` - Wait for dynamic content
- `verifyDynamicContent(locator, expectedContent)` - Verify content

### 13. Iterator/List Methods
- `clickAddButton(iteratorLocator, addButtonLocator)` - Click add button
- `clickDeleteButton(iteratorLocator, index)` - Delete item
- `getIteratorItemCount(iteratorLocator)` - Get item count
- `fillIteratorItem(iteratorLocator, index, data)` - Fill iterator item

### 14. Utility Methods
- `scrollToElement(locator)` - Scroll to element
- `scrollToTop()` - Scroll to top
- `scrollToBottom()` - Scroll to bottom
- `takeScreenshot(name)` - Take screenshot
- `getElementAttribute(locator, attribute)` - Get attribute
- `getElementText(locator)` - Get text
- `hoverOverElement(locator)` - Hover over element

### 15. Special Field Methods
- `selectLocationWithEdit(locator, address)` - Location with edit
- `selectLOBOption(locator, lobValue)` - Select LOB
- `selectButtonListOption(locator, optionValue)` - Button list selection

### 16. Locator Helper Methods
- `getLocatorByPath(locators, path)` - Get locator by path
- `loadLocators(filePath)` - Load locators from JSON

### 17. Error Handling Methods
- `retryWithBackoff(action, maxRetries, delay)` - Retry with backoff

## Usage Examples

### Example 1: Basic Form Filling
```javascript
import { enterText, selectDate, clickButton } from '../support/ReusableMethods'

enterText('#ho-firstName', 'John')
enterText('#ho-lastName', 'Doe')
selectDate('#ho-applicantDOB', '01/15/1990')
clickButton('#ho-submitBtn')
```

### Example 2: Using Locators from JSON
```javascript
import { loadLocators, getLocatorByPath, enterText } from '../support/ReusableMethods'

loadLocators('locators/HO.Quote.Locators.json').then(locators => {
  const firstNameLocator = getLocatorByPath(locators, 'landing.agencyDetails.agencydetails.locator')
  enterText(firstNameLocator, 'John')
})
```

### Example 3: Fill Form from Object
```javascript
import { fillForm } from '../support/ReusableMethods'

const formData = {
  '#ho-firstName': 'John',
  '#ho-lastName': 'Doe',
  '#ho-state': 'select:CA',
  '#ho-renewalAccount': 'toggle:Yes',
  '#ho-isPropertyLLC': true
}

fillForm(formData)
```

### Example 4: Working with Iterators
```javascript
import { clickAddButton, fillIteratorItem } from '../support/ReusableMethods'

clickAddButton('.claimdetails-panel')
fillIteratorItem('.claimdetails-panel', 0, {
  '#ho-claimsDateofLoss': 'date:01/01/2023',
  '#ho-claimsAmountPaid': '5000',
  '#ho-claimsTypeOfIncident': 'select:Fire'
})
```

### Example 5: Complete Test Flow
```javascript
import {
  navigateToPage,
  selectAPISearchInput,
  selectLocationWithEdit,
  selectLOBOption,
  clickButton
} from '../support/ReusableMethods'

navigateToPage('/Quote/Landing')
selectAPISearchInput('#ho-agencydetails', 'ABC', 'ABC Agency Inc')
selectAPISearchInput('#ho-agentdetails', 'John', 'John Smith')
selectLocationWithEdit('#ho-propertyAddress', '123 Main St, New York, NY 10001')
selectLOBOption('#ho-lineofbusiness', 'HO3')
clickButton('#ho-nextPage')
```

## Best Practices

1. **Always use locators from JSON files** - Don't hardcode selectors
2. **Use descriptive method names** - Makes tests more readable
3. **Handle waits properly** - Methods include built-in waits
4. **Verify after actions** - Use verification methods to confirm actions
5. **Use form data objects** - Makes tests more maintainable
6. **Handle errors gracefully** - Use retry mechanisms for flaky elements

## Notes

- All methods include default timeouts (10 seconds)
- Methods handle visibility and enabled state checks
- Error messages are consistent and helpful
- Methods are designed to work with your locator structure
- All methods return Cypress chainables for chaining
