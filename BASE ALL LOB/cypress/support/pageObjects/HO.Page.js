// ***********************************************************
// Homeowners (HO) Page Object
// Contains methods for Homeowners quote and policy pages
// ***********************************************************

import { clickElement, selectAPISearchInput, selectLocationWithEdit, enterText } from '../ReusableMethods'

class HOPage {
  /**
   * Fill landing page details - select agency and agent
   * Uses reusable methods for API search input selection
   * @param {Object} testData - Test data object containing agency and agent names
   * @example fillLandingPageDetails(testData)
   */
  fillLandingPageDetails(testData) {
    cy.wait(2000)
    return cy.fixture('../locators/HO.Quote.Locators.json').then((locators) => {
      cy.log('Starting fillLandingPageDetails')
      cy.log('Test data:', testData.quoteLanding)

      // Validate locators exist
      if (!locators.landing || !locators.landing.agencyDetails || !locators.landing.agencyDetails.agencydetails) {
        throw new Error('agencyDetails locator not found in HO.Quote.Locators.json')
      }
      if (!locators.landing.agentDetails || !locators.landing.agentDetails.agentdetails) {
        throw new Error('agentDetails locator not found in HO.Quote.Locators.json')
      }

      // Validate test data exists
      if (!testData.quoteLanding || !testData.quoteLanding.agencyDetails || !testData.quoteLanding.agencyDetails.agencydetails) {
        throw new Error('agencydetails value not found in testData.quoteLanding.agencyDetails.agencydetails')
      }
      if (!testData.quoteLanding.agentDetails || !testData.quoteLanding.agentDetails.agentdetails) {
        throw new Error('agentdetails value not found in testData.quoteLanding.agentDetails.agentdetails')
      }

      const agencyLocator = locators.landing.agencyDetails.agencydetails.locator
      const agencySearchText = testData.quoteLanding.agencyDetails.agencydetails
      const agencySelectOption = testData.quoteLanding.agencyDetails.agencydetails

      cy.log(`Selecting agency: ${agencySearchText} using locator: ${agencyLocator}`)

      // Select agency using reusable method - direct use of locators and test data
      selectAPISearchInput(agencyLocator, agencySearchText, agencySelectOption)

      // Wait a bit for agency selection to complete
      cy.wait(2000)

      const agentLocator = locators.landing.agentDetails.agentdetails.locator
      const agentSearchText = testData.quoteLanding.agentDetails.agentdetails
      const agentSelectOption = testData.quoteLanding.agentDetails.agentdetails

      cy.log(`Selecting agent: ${agentSearchText} using locator: ${agentLocator}`)

      // Select agent using reusable method - direct use of locators and test data
      selectAPISearchInput(agentLocator, agentSearchText, agentSelectOption)

      // Wait for agent selection to complete
      cy.wait(2000)
      
      // Handle address entry based on Google Search setting
      if (testData.quoteLanding.AddressQuickSearch.GoogleSearch === 'yes') {
        // Enter address in Google search field
        cy.fixture('../locators/HO.Quote.Locators.json').then((locators) => {
          const addressLocator = locators.landing.propertyAddress.propertyAddress.locator
          const addressValue = testData.quoteLanding.AddressQuickSearch.GoogleAddress

          cy.log(`Entering address in Google search: ${addressValue}`)
          // Use API search input method for address search
          selectAPISearchInput(addressLocator, addressValue, addressValue)
        })
      } else {
        // Enter address in individual fields
        cy.log('Entering address in individual fields')
        // Enter Street Address 1
        enterText(
          locators.landing.propertyAddress.StreetAddress1.locator,
          testData.quoteLanding.AddressQuickSearch['Street Address 1']
        )

        // Enter Street Address 2 (optional)
        if (testData.quoteLanding.AddressQuickSearch['Street Address 2']) {
          enterText(
            locators.landing.propertyAddress.StreetAddress2.locator,
            testData.quoteLanding.AddressQuickSearch['Street Address 2']
          )
        }

        // Enter City
        enterText(
          locators.landing.propertyAddress.City.locator,
          testData.quoteLanding.AddressQuickSearch.City
        )

        // Enter State
        enterText(
          locators.landing.propertyAddress.State.locator,
          testData.quoteLanding.AddressQuickSearch.State
        )

        // Enter Zip
        enterText(
          locators.landing.propertyAddress.Zip.locator,
          testData.quoteLanding.AddressQuickSearch.Zip
        )
      }

      // Click on LOB (Line of Business) to proceed
      cy.log('Clicking on LOB to proceed')
      clickElement(locators.landing.lineOfBusiness.lineofbusiness.locator)
      cy.wait(2000)

      // Click on START SUBMISSION button
      cy.log('Clicking on START SUBMISSION button')
        clickElement(locators.landing.lineOfBusiness.StartSubmission.locator)
        cy.wait(2000)
 

      cy.log('fillLandingPageDetails completed')
    })
  }

  /**
   * Fill quote details on the quick quote page
   * @param {Object} testData - Test data object
   */
  fillQuoteDetails(testData) {
    return cy.fixture('../locators/HO.Quote.Locators.json').then((locators) => {
      // This method should fill quote details - placeholder implementation
      cy.log('Filling quote details...')
      // Add implementation based on actual page elements and data structure
    })
  }

  /**
   * Fill policy details
   * @param {Object} policyDetails - Policy details data
   */
  fillPolicyDetails(policyDetails) {
    // Implementation for filling policy details
    cy.log('Filling policy details...')
    // Add implementation based on actual page elements
  }

  /**
   * Fill property address details
   * @param {Object} propertyAddress - Property address data
   */
  fillPropertyAddress(propertyAddress) {
    // Implementation for filling property address
    cy.log('Filling property address...')
    // Add implementation based on actual page elements
  }

  /**
   * Fill underwriter details
   * @param {Object} coverage - Coverage/underwriter data
   */
  fillUnderwriterDetails(coverage) {
    // Implementation for filling underwriter details
    cy.log('Filling underwriter details...')
    // Add implementation based on actual page elements
  }

  /**
   * Fill coverage details
   * @param {Object} coverage - Coverage data
   */
  fillCoverageDetails(coverage) {
    // Implementation for filling coverage details
    cy.log('Filling coverage details...')
    // Add implementation based on actual page elements
  }
}

export default new HOPage()
