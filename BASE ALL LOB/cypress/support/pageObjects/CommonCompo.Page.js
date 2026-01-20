import { enterText, clickElement } from '../ReusableMethods'

/**
 * Common Component Page Object
 * Contains methods for common UI interactions like login and LOB selection
 */
class CommonCompoPage {
  /**
   * Login method
   * @param {string} username - Username to login with
   * @param {string} password - Password to login with
   * @example login('Agent.D', '20#Hammer')
   */
  login(username, password) {
    cy.fixture('../locators/CommonCompo.Locators.json').then((locators) => {
      // Enter username
      enterText(locators.login.username.locator, username, true)
      
      // Enter password
      enterText(locators.login.password.locator, password, true)
      
      // Click sign in button
      clickElement(locators.login.signInButton.locator)
      
      // Wait for login to complete
      cy.wait(2000)
    })
  }

  
  loginAsAgent(env) {
    cy.fixture('../config/env_config.json').then((config) => {
      const envName = config.env
      const envConfig = config[envName]
      
      if (!envConfig) {
        throw new Error(`Environment ${envName} not found in env_config.json`)
      }
      
      this.login(envConfig.AgentUsername, envConfig.AgentPassword)
    })
  }

  loginAsUW(env) {
    cy.fixture('../config/env_config.json').then((config) => {
      const envName = config.env
      const envConfig = config[envName]
      
      if (!envConfig) {
        throw new Error(`Environment ${envName} not found in env_config.json`)
      }
      
      this.login(envConfig.UWUsername, envConfig.UWPassword)
    })
  }

  /**
   * Select LOB (Line of Business) from the selection screen
   * Uses locators from CommonCompo.Locators.json
   * @param {string} lobCode - LOB code (HO, FLD, PA) or locator key name
   * @example selectLOB('HO') or selectLOB('homeowners')
   */
  selectLOB(lobCode) {
    cy.fixture('../locators/CommonCompo.Locators.json').then((locators) => {
      // Map LOB codes to locator keys
      const lobCodeMap = {
        'HO': 'homeowners',
        'FLD': 'flood',
        'PA': 'personalAuto',
        'CA': 'commercialAuto'
      }
      
      // Convert LOB code to locator key - must exist in map
      if (!lobCodeMap[lobCode]) {
        throw new Error(`LOB code '${lobCode}' not found in LOB code map. Available codes: ${Object.keys(lobCodeMap).join(', ')}`)
      }
      const lobKey = lobCodeMap[lobCode]
      
      // Check if locator exists
      if (locators.lobSelection[lobKey]) {
        const lobLocator = locators.lobSelection[lobKey].locator
        
        // Wait for element to be visible and exist
        cy.get(lobLocator, { timeout: 15000 })
          .should('be.visible')
          .should('exist')
        
        // Scroll element into view if needed
        cy.get(lobLocator).scrollIntoView()
        
        // Wait a bit for any animations
        cy.wait(500)
        
        // Click the element (use force if element is covered by another element)
        cy.get(lobLocator).click({ force: true })
        
        cy.wait(2000) // Wait for navigation
      } else {
        throw new Error(`LOB '${lobCode}' not found. Available LOBs: ${Object.keys(locators.lobSelection).join(', ')}`)
      }
    })
  }

  /**
   * Select LOB from env_config.json
   * Retrieves LOB name from config and selects it
   * @example selectLOBFromConfig()
   */
  selectLOBFromConfig() {
    cy.fixture('../config/env_config.json').then((config) => {
      if (config.LOB) {
        // Wait for LOB selection page to be ready
        cy.get('body', { timeout: 1000 }).should('be.visible')
        cy.wait(1000) // Wait for page to stabilize
        
        this.selectLOB(config.LOB)
      } else {
        throw new Error('LOB not found in env_config.json')
      }
    })
  }

  /**
   * Click Skip button
   * Uses locators from CommonCompo.Locators.json
   * @example clickSkipButton()
   */
  clickSkipButton() {
    cy.fixture('../locators/CommonCompo.Locators.json').then((locators) => {
      if (locators.navigation && locators.navigation.skipButton) {
        clickElement(locators.navigation.skipButton.locator)
        cy.wait(1000)
      } else {
        throw new Error('Skip button locator not found in CommonCompo.Locators.json')
      }
    })
  }

  /**
   * Click Start Submission button
   * Uses locators from CommonCompo.Locators.json
   * @example clickStartSubmission()
   */
  clickStartSubmission() {
    cy.fixture('../locators/CommonCompo.Locators.json').then((locators) => {
      if (locators.LHSIcon && locators.LHSIcon.startSubmission) {
        clickElement(locators.LHSIcon.startSubmission.locator)
        cy.wait(1000)
      } else {
        throw new Error('Start Submission button locator not found in CommonCompo.Locators.json')
      }
    })
  }

  

}

export default new CommonCompoPage()
