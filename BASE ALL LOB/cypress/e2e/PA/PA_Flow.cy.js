// ***********************************************************
// Personal Auto (PA) Test Flow
// E2E tests for Personal Auto quote and policy flows
// ***********************************************************

import PAPage from '../../support/pageObjects/PA.Page.js'
import CommonCompoPage from '../../support/pageObjects/CommonCompo.Page.js'
import { visitApplicationUrl } from '../../support/CommonFunctions'

describe('Personal Auto (PA) Flow Tests', () => {
  let testData
  let baseData

  before(() => {
    // Visit application and login for UAT environment
    visitApplicationUrl()
    CommonCompoPage.loginAsUW()
    CommonCompoPage.clickSkipButton()
    CommonCompoPage.selectLOB('PA')

    // Load test data
    cy.fixture('PATestData.json').then((data) => {
      testData = data
    })
    cy.fixture('base_PA.json').then((data) => {
      baseData = data
    })

  // Note: LOB selection is handled automatically in e2e.js beforeEach hook

  it('Should complete new PA quote flow with static data', () => {
    const quoteData = testData.testScenarios.newQuote
    
    // Navigate to PA quote page
    CommonCompoPage.clickNavigation('quotes')
    cy.contains('Personal Auto').click()
    
    // Complete quote flow
    PAPage.completeQuoteFlow(quoteData)
    
    // Verify quote is generated
    cy.url().should('include', '/quote')
    CommonCompoPage.verifySuccessNotification('Quote generated successfully')
  })

  it('Should complete new PA quote flow with dynamic data', () => {
    // Generate dynamic test data
    const dynamicData = Cypress.RandomTestDataGenerator.generatePATestData(baseData.baseData)
    
    // Navigate to PA quote page
    CommonCompoPage.clickNavigation('quotes')
    cy.contains('Personal Auto').click()
    
    // Complete quote flow with dynamic data
    PAPage.completeQuoteFlow(dynamicData)
    
    // Verify quote is generated
    cy.url().should('include', '/quote')
    CommonCompoPage.verifySuccessNotification('Quote generated successfully')
  })

  it('Should view existing PA policy', () => {
    const policyData = testData.testScenarios.existingPolicy
    
    // Navigate to policies
    CommonCompoPage.clickNavigation('policies')
    cy.contains('Personal Auto').click()
    
    // Search for policy
    cy.get('#policy-search').type(policyData.policyNumber)
    cy.get('#policy-search-btn').click()
    
    // Verify policy details
    PAPage.verifyPolicyNumber(policyData.policyNumber)
    PAPage.verifyEffectiveDate(policyData.effectiveDate)
    PAPage.verifyExpirationDate(policyData.expirationDate)
  })

  it('Should save PA quote as draft', () => {
    const quoteData = testData.testScenarios.newQuote
    
    // Navigate to PA quote page
    CommonCompoPage.clickNavigation('quotes')
    cy.contains('Personal Auto').click()
    
    // Fill partial quote data
    PAPage.fillVehicleDetails(quoteData.vehicleDetails)
    PAPage.fillDriverDetails(quoteData.driverDetails)
    
    // Save as draft
    PAPage.clickSave()
    
    // Verify draft saved
    CommonCompoPage.verifySuccessNotification('Quote saved as draft')
  })

  it('Should validate VIN format', () => {
    // Navigate to PA quote page
    CommonCompoPage.clickNavigation('quotes')
    cy.contains('Personal Auto').click()
    
    // Enter invalid VIN
    PAPage.enterVIN('INVALID-VIN')
    
    // Try to continue
    PAPage.clickContinue()
    
    // Verify validation error
    CommonCompoPage.verifyErrorNotification('Invalid VIN format')
    cy.get('#pa-vehicle-vin').should('have.class', 'error')
  })

  it('Should validate driver age requirements', () => {
    // Navigate to PA quote page
    CommonCompoPage.clickNavigation('quotes')
    cy.contains('Personal Auto').click()
    
    // Fill vehicle details
    PAPage.fillVehicleDetails({
      vin: Cypress.RandomTestDataGenerator.getRandomVIN(),
      year: '2023',
      make: 'Honda',
      model: 'Accord',
      trim: 'EX'
    })
    
    // Enter date of birth for underage driver
    const underageDOB = new Date()
    underageDOB.setFullYear(underageDOB.getFullYear() - 16)
    PAPage.enterDriverDateOfBirth(underageDOB.toISOString().split('T')[0])
    
    // Try to continue
    PAPage.clickContinue()
    
    // Verify validation error
    CommonCompoPage.verifyErrorNotification('Driver must be at least 18 years old')
  })
})

