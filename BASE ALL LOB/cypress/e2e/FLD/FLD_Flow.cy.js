// ***********************************************************
// Flood (FLD) Test Flow
// E2E tests for Flood quote and policy flows
// ***********************************************************

import FLDPage from '../../support/pageObjects/FLD.Page.js'
import CommonCompoPage from '../../support/pageObjects/CommonCompo.Page.js'
import { visitApplicationUrl } from '../../support/CommonFunctions'

describe('Flood (FLD) Flow Tests', () => {
  let testData
  let baseData

  before(() => {
    // Visit application and login for UAT environment
    visitApplicationUrl()
    CommonCompoPage.loginAsUW()
    CommonCompoPage.clickSkipButton()
    CommonCompoPage.selectLOB('FLD')

    // Load test data
    cy.fixture('FLDTestData.json').then((data) => {
      testData = data
    })
    cy.fixture('base_FLD.json').then((data) => {
      baseData = data
    })
  })

  // Note: LOB selection is handled automatically in e2e.js beforeEach hook

  it('Should complete new FLD quote flow with static data', () => {
    const quoteData = testData.testScenarios.newQuote
    
    // Navigate to FLD quote page
    CommonCompoPage.clickNavigation('quotes')
    cy.contains('Flood').click()
    
    // Complete quote flow
    FLDPage.completeQuoteFlow(quoteData)
    
    // Verify quote is generated
    cy.url().should('include', '/quote')
    CommonCompoPage.verifySuccessNotification('Quote generated successfully')
  })

  it('Should complete new FLD quote flow with dynamic data', () => {
    // Generate dynamic test data
    const dynamicData = Cypress.RandomTestDataGenerator.generateFLDTestData(baseData.baseData)
    
    // Navigate to FLD quote page
    CommonCompoPage.clickNavigation('quotes')
    cy.contains('Flood').click()
    
    // Complete quote flow with dynamic data
    FLDPage.completeQuoteFlow(dynamicData)
    
    // Verify quote is generated
    cy.url().should('include', '/quote')
    CommonCompoPage.verifySuccessNotification('Quote generated successfully')
  })

  it('Should view existing FLD policy', () => {
    const policyData = testData.testScenarios.existingPolicy
    
    // Navigate to policies
    CommonCompoPage.clickNavigation('policies')
    cy.contains('Flood').click()
    
    // Search for policy
    cy.get('#policy-search').type(policyData.policyNumber)
    cy.get('#policy-search-btn').click()
    
    // Verify policy details
    FLDPage.verifyPolicyNumber(policyData.policyNumber)
    FLDPage.verifyEffectiveDate(policyData.effectiveDate)
    FLDPage.verifyExpirationDate(policyData.expirationDate)
  })

  it('Should save FLD quote as draft', () => {
    const quoteData = testData.testScenarios.newQuote
    
    // Navigate to FLD quote page
    CommonCompoPage.clickNavigation('quotes')
    cy.contains('Flood').click()
    
    // Fill partial quote data
    FLDPage.fillPropertyAddress(quoteData.propertyAddress)
    FLDPage.fillPropertyDetails(quoteData.propertyDetails)
    
    // Save as draft
    FLDPage.clickSave()
    
    // Verify draft saved
    CommonCompoPage.verifySuccessNotification('Quote saved as draft')
  })

  it('Should validate flood zone selection', () => {
    // Navigate to FLD quote page
    CommonCompoPage.clickNavigation('quotes')
    cy.contains('Flood').click()
    
    // Fill property address
    FLDPage.fillPropertyAddress({
      street: '123 Test Street',
      city: 'Miami',
      state: 'FL',
      zipCode: '33101'
    })
    
    // Try to continue without selecting flood zone
    FLDPage.clickContinue()
    
    // Verify validation error
    CommonCompoPage.verifyErrorNotification('Please select a flood zone')
  })
})

