// ***********************************************************
// Flood (FLD) Page Object
// Contains methods for Flood quote and policy pages
// ***********************************************************

import {
  clickElement,
  enterText,
  selectDropdownOption,
  checkCheckbox,
  verifyText
} from '../CommonFunctions.js'

class FLDPage {
  // Property Address methods
  enterPropertyStreet(street) {
    enterText('#fld-property-street', street)
  }

  enterPropertyCity(city) {
    enterText('#fld-property-city', city)
  }

  selectPropertyState(state) {
    selectDropdownOption('#fld-property-state', state)
  }

  enterPropertyZipCode(zipCode) {
    enterText('#fld-property-zip', zipCode)
  }

  fillPropertyAddress(address) {
    this.enterPropertyStreet(address.street)
    this.enterPropertyCity(address.city)
    this.selectPropertyState(address.state)
    this.enterPropertyZipCode(address.zipCode)
  }

  // Property Details methods
  selectFloodZone(zone) {
    selectDropdownOption('#fld-flood-zone', zone)
  }

  checkElevationCertificate(hasCertificate) {
    checkCheckbox('#fld-elevation-cert', hasCertificate)
  }

  checkBasement(hasBasement) {
    checkCheckbox('#fld-basement', hasBasement)
  }

  fillPropertyDetails(details) {
    this.selectFloodZone(details.floodZone)
    this.checkElevationCertificate(details.elevationCertificate)
    this.checkBasement(details.basement)
  }

  // Coverage methods
  enterBuildingCoverage(amount) {
    enterText('#fld-building-coverage', amount)
  }

  enterContentsCoverage(amount) {
    enterText('#fld-contents-coverage', amount)
  }

  fillCoverage(coverage) {
    this.enterBuildingCoverage(coverage.buildingCoverage)
    this.enterContentsCoverage(coverage.contentsCoverage)
  }

  // Button methods
  clickContinue() {
    clickElement('#fld-continue-btn')
  }

  clickGetQuote() {
    clickElement('#fld-get-quote-btn')
  }

  clickSave() {
    clickElement('#fld-save-btn')
  }

  // Policy page methods
  verifyPolicyNumber(policyNumber) {
    verifyText('#fld-policy-number', policyNumber)
  }

  verifyEffectiveDate(date) {
    verifyText('#fld-effective-date', date)
  }

  verifyExpirationDate(date) {
    verifyText('#fld-expiration-date', date)
  }

  // Complete quote flow
  completeQuoteFlow(testData) {
    this.fillPropertyAddress(testData.propertyAddress)
    this.clickContinue()
    this.fillPropertyDetails(testData.propertyDetails)
    this.clickContinue()
    this.fillCoverage(testData.coverage)
    this.clickGetQuote()
  }
}

export default new FLDPage()

