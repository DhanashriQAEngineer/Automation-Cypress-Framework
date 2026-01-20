// ***********************************************************
// Homeowners (HO) Page Object
// Contains methods for Homeowners quote and policy pages
// ***********************************************************

import {
  generateYesNoInTestData,
  generateAddressData,
  generateTextInTestData,
  generateTextWithLength
} from '../RandomTestDataGenerator'

class HOPageRamdomValue {
  /**
   * Generate and prepare test data before each test
   * Calls random generator functions to populate test data
   * This function should be called in before() or beforeEach() hook
   * @returns {Cypress.Chainable<Object>} Updated test data object
   * @example generateTestData().then((testData) => { // use testData in tests })
   */
  generateTestData() {
    return cy.fixture('HOTestData.json').then((testData) => {
      // Generate renewal account yes/no
      generateYesNoInTestData(testData, 'quoteLanding.renewalAccountDetails.renewalAccount')

      // Handle renewal fields if renewal is "yes"
      const renewalPromise = testData.quoteLanding.renewalAccountDetails.renewalAccount === 'yes'
        ? cy.fixture('../locators/HO.Quote.Locators.json').then((locators) => {
            // Validate and get expiring policy number minLength and maxLength from locators
            if (!locators.landing || !locators.landing.renewalAccountDetails || !locators.landing.renewalAccountDetails.expiringPolicynNo) {
              throw new Error('expiringPolicynNo locator not found in HO.Quote.Locators.json')
            }
            if (!locators.landing.renewalAccountDetails.expiringPolicynNo.minLength || !locators.landing.renewalAccountDetails.expiringPolicynNo.maxLength) {
              throw new Error('minLength or maxLength not found for expiringPolicynNo in HO.Quote.Locators.json')
            }
            generateTextInTestData(testData, 'quoteLanding.renewalAccountDetails.expiringPolicynNo',
              parseInt(locators.landing.renewalAccountDetails.expiringPolicynNo.minLength),
              parseInt(locators.landing.renewalAccountDetails.expiringPolicynNo.maxLength)
            )

            // Validate and get renewal term minLength and maxLength from locators
            if (!locators.landing || !locators.landing.renewalAccountDetails || !locators.landing.renewalAccountDetails.renewalTerm) {
              throw new Error('renewalTerm locator not found in HO.Quote.Locators.json')
            }
            if (!locators.landing.renewalAccountDetails.renewalTerm.minLength || !locators.landing.renewalAccountDetails.renewalTerm.maxLength) {
              throw new Error('minLength or maxLength not found for renewalTerm in HO.Quote.Locators.json')
            }
            generateTextInTestData(testData, 'quoteLanding.renewalAccountDetails.renewalTerm',
              parseInt(locators.landing.renewalAccountDetails.renewalTerm.minLength),
              parseInt(locators.landing.renewalAccountDetails.renewalTerm.maxLength)
            )

            // Validate and get carrier ID minLength and maxLength from locators
            if (!locators.landing || !locators.landing.renewalAccountDetails || !locators.landing.renewalAccountDetails.carrierID) {
              throw new Error('carrierID locator not found in HO.Quote.Locators.json')
            }
            if (!locators.landing.renewalAccountDetails.carrierID.minLength || !locators.landing.renewalAccountDetails.carrierID.maxLength) {
              throw new Error('minLength or maxLength not found for carrierID in HO.Quote.Locators.json')
            }
            generateTextInTestData(testData, 'quoteLanding.renewalAccountDetails.carrierID',
              parseInt(locators.landing.renewalAccountDetails.carrierID.minLength),
              parseInt(locators.landing.renewalAccountDetails.carrierID.maxLength)
            )

            return testData
          })
        : Promise.resolve(testData)

      // After renewal processing, generate address data and firstName, then write file once
      return renewalPromise.then((updatedTestData) => {
        testData = updatedTestData

        // Generate address data (Google search or manual) - always runs
        generateAddressData(testData)

        // Generate firstName for primaryPolicyHolder after address generation
        return cy.fixture('../locators/HO.Quote.Locators.json').then((locators) => {
          generateTextWithLength(testData, 'primaryPolicyHolder.firstName',
            parseInt(locators.quickquoteinfo.primaryPolicyHolder.firstName.minLength),
            parseInt(locators.quickquoteinfo.primaryPolicyHolder.firstName.maxLength)
          )

          // Save generated test data to JSON file once at the end
          return cy.task('writeJsonFile', {
            filePath: 'cypress/fixtures/HOTestData.json',
            data: testData
          }).then(() => {
            // Add more random generator function calls here as needed
            // Example: generateYesNoInTestData(testData, 'quickQuoteInfo.primaryPolicyHolder.isMailingSame')

            return testData
          })
        })
      })
    })
  }
}

export default new HOPageRamdomValue()
