// ***********************************************************
// Homeowners (HO) Test Flow
// E2E tests for Homeowners quote and policy flows
// ***********************************************************

import HOPage from '../../support/pageObjects/HO.Page.js'
import HOPageRamdomValue from '../../support/pageObjects/HO.Page.RamdomValue.js'
import CommonCompoPage from '../../support/pageObjects/CommonCompo.Page.js'
import { visitApplicationUrl } from '../../support/CommonFunctions'

describe('Homeowners (HO) Flow Tests', () => {
  let testData
  let baseData

  before(() => {
    // Visit application URL for UAT environment
    visitApplicationUrl()
    CommonCompoPage.loginAsUW()
    CommonCompoPage.clickSkipButton()
    return HOPageRamdomValue.generateTestData().then((generatedData) => {
      testData = generatedData
    })
  })
  it('Positive Test Case 1', () => {
    cy.log('Starting test case')
    cy.log('Test data:', testData)

    CommonCompoPage.selectLOB('HO')
    CommonCompoPage.clickStartSubmission()
    HOPage.fillLandingPageDetails(testData)

    HOPage.fillQuoteDetails()
    HOPage.fillPolicyDetails(testData.application.policyDetails)
    HOPage.fillPropertyAddress(testData.application.property)
    HOPage.fillUnderwriterDetails(testData.quickQuoteRating)
    HOPage.fillCoverageDetails(testData.quickQuoteRating)
  })
 
})

