// ***********************************************************
// Personal Auto (PA) Page Object
// Contains methods for Personal Auto quote and policy flows
// ***********************************************************

import {
  clickElement,
  enterText,
  selectDropdownOption,
  checkCheckbox,
  verifyText
} from '../CommonFunctions.js'

class PAPage {
  // Vehicle Details methods
  enterVIN(vin) {
    enterText('#pa-vehicle-vin', vin)
  }

  enterVehicleYear(year) {
    enterText('#pa-vehicle-year', year)
  }

  selectVehicleMake(make) {
    selectDropdownOption('#pa-vehicle-make', make)
  }

  selectVehicleModel(model) {
    selectDropdownOption('#pa-vehicle-model', model)
  }

  selectVehicleTrim(trim) {
    selectDropdownOption('#pa-vehicle-trim', trim)
  }

  fillVehicleDetails(vehicle) {
    this.enterVIN(vehicle.vin)
    this.enterVehicleYear(vehicle.year)
    this.selectVehicleMake(vehicle.make)
    this.selectVehicleModel(vehicle.model)
    this.selectVehicleTrim(vehicle.trim)
  }

  // Driver Details methods
  enterDriverFirstName(firstName) {
    enterText('#pa-driver-first-name', firstName)
  }

  enterDriverLastName(lastName) {
    enterText('#pa-driver-last-name', lastName)
  }

  enterDriverDateOfBirth(dob) {
    enterText('#pa-driver-dob', dob)
  }

  enterDriverLicenseNumber(licenseNumber) {
    enterText('#pa-driver-license', licenseNumber)
  }

  selectDriverLicenseState(state) {
    selectDropdownOption('#pa-driver-license-state', state)
  }

  fillDriverDetails(driver) {
    this.enterDriverFirstName(driver.firstName)
    this.enterDriverLastName(driver.lastName)
    this.enterDriverDateOfBirth(driver.dateOfBirth)
    this.enterDriverLicenseNumber(driver.licenseNumber)
    this.selectDriverLicenseState(driver.licenseState)
  }

  // Coverage methods
  selectBodilyInjury(coverage) {
    selectDropdownOption('#pa-bodily-injury', coverage)
  }

  selectPropertyDamage(coverage) {
    selectDropdownOption('#pa-property-damage', coverage)
  }

  checkComprehensive(checked) {
    checkCheckbox('#pa-comprehensive', checked)
  }

  checkCollision(checked) {
    checkCheckbox('#pa-collision', checked)
  }

  fillCoverage(coverage) {
    this.selectBodilyInjury(coverage.bodilyInjury)
    this.selectPropertyDamage(coverage.propertyDamage)
    this.checkComprehensive(coverage.comprehensive)
    this.checkCollision(coverage.collision)
  }

  // Button methods
  clickContinue() {
    clickElement('#pa-continue-btn')
  }

  clickGetQuote() {
    clickElement('#pa-get-quote-btn')
  }

  clickSave() {
    clickElement('#pa-save-btn')
  }

  // Policy page methods
  verifyPolicyNumber(policyNumber) {
    verifyText('#pa-policy-number', policyNumber)
  }

  verifyEffectiveDate(date) {
    verifyText('#pa-effective-date', date)
  }

  verifyExpirationDate(date) {
    verifyText('#pa-expiration-date', date)
  }

  // Complete quote flow
  completeQuoteFlow(testData) {
    this.fillVehicleDetails(testData.vehicleDetails)
    this.clickContinue()
    this.fillDriverDetails(testData.driverDetails)
    this.clickContinue()
    this.fillCoverage(testData.coverage)
    this.clickGetQuote()
  }
}

export default new PAPage()

