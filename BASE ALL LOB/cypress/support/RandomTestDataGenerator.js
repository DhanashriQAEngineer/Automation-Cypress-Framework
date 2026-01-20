
/**
 * Helper function to set nested value in object by path
 * @param {Object} obj - Object to update
 * @param {string} path - Dot-separated path (supports bracket notation for keys with spaces)
 * @param {*} value - Value to set
 */
function setNestedValue(obj, path, value) {
  const pathParts = path.split('.')
  let current = obj

  // Navigate to parent of target
  for (let i = 0; i < pathParts.length - 1; i++) {
    const key = pathParts[i]
    // Handle bracket notation for keys with spaces
    if (key.includes('[') && key.includes(']')) {
      const bracketMatch = key.match(/(.+)\[["'](.+)["']\]/)
      if (bracketMatch) {
        const objKey = bracketMatch[1]
        const bracketKey = bracketMatch[2]
        if (!current[objKey]) {
          current[objKey] = {}
        }
        current = current[objKey]
        if (!current[bracketKey]) {
          current[bracketKey] = {}
        }
        current = current[bracketKey]
        continue
      }
    }
    
    if (!current[key]) {
      current[key] = {}
    }
    current = current[key]
  }
  
  // Set the value
  const finalKey = pathParts[pathParts.length - 1]
  // Handle bracket notation for final key
  if (finalKey.includes('[') && finalKey.includes(']')) {
    const bracketMatch = finalKey.match(/(.+)\[["'](.+)["']\]/)
    if (bracketMatch) {
      const objKey = bracketMatch[1]
      const bracketKey = bracketMatch[2]
      if (!current[objKey]) {
        current[objKey] = {}
      }
      current[objKey][bracketKey] = value
    } else {
      current[finalKey] = value
    }
  } else {
    current[finalKey] = value
  }
}

/**
 * Generate random text of specified length
 * @param {number} length - Length of text to generate
 * @returns {string} Random text string
 * @example getRandomText(10) // Returns random 10-character string
 */
export function getRandomText(length) {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return result
}

/**
 * Generate random yes or no
 * @returns {string} Random 'yes' or 'no'
 * @example getRandomYesNo() // Returns 'yes' or 'no'
 */
export function getRandomYesNo() {
  const random = Math.random() < 0.5
  return random ? 'yes' : 'no'
}

/**
 * Generate random text value and store in test data
 * @param {Object} testData - Test data object to update
 * @param {string} dataPath - Dot-separated path in test data to store the value (e.g., 'quoteLanding.agencyDetails.agencydetails')
 * @param {number} minLength - Minimum length of text to generate
 * @param {number} maxLength - Maximum length of text to generate
 * @returns {Object} Updated test data object with random text value
 * @example generateTextInTestData(testData, 'quoteLanding.agencyDetails.agencydetails', 5, 20)
 */
export function generateTextInTestData(testData, dataPath, minLength, maxLength) {
  // Validate min and max length
  if (minLength < 0 || maxLength < 0) {
    throw new Error('minLength and maxLength must be non-negative numbers')
  }
  if (minLength > maxLength) {
    throw new Error('minLength cannot be greater than maxLength')
  }
  
  // Generate random length between min and max (inclusive)
  const length = Math.floor(Math.random() * (maxLength - minLength + 1)) + minLength
  const randomText = getRandomText(length)
  
  setNestedValue(testData, dataPath, randomText)
  return testData
}

/**
 * Generate random yes/no and store in test data
 * @param {Object} testData - Test data object to update
 * @param {string} dataPath - Dot-separated path in test data to store the value (e.g., 'quoteLanding.renewalAccountDetails.renewalAccount')
 * @returns {Object} Updated test data object with yes/no value
 * @example generateYesNoInTestData(testData, 'quoteLanding.renewalAccountDetails.renewalAccount')
 */
export function generateYesNoInTestData(testData, dataPath) {
  const yesNoValue = getRandomYesNo()
  setNestedValue(testData, dataPath, yesNoValue)
  return testData
}

/**
 * Generate text with minimum and maximum length constraints and store in test data
 * @param {Object} testData - Test data object to update
 * @param {string} storagePath - Dot-separated path where to store the generated text (e.g., 'quoteLanding.agencyDetails.agencyCode')
 * @param {number} minLength - Minimum length of text to generate
 * @param {number} maxLength - Maximum length of text to generate
 * @returns {Object} Updated test data object with generated text value
 * @example generateTextWithLength(testData, 'quoteLanding.policyDetails.policyNumber', 8, 12)
 */
export function generateTextWithLength(testData, storagePath, minLength, maxLength) {
  // Validate parameters
  if (!testData || typeof testData !== 'object') {
    throw new Error('testData must be a valid object')
  }
  if (!storagePath || typeof storagePath !== 'string') {
    throw new Error('storagePath must be a non-empty string')
  }
  if (typeof minLength !== 'number' || typeof maxLength !== 'number') {
    throw new Error('minLength and maxLength must be numbers')
  }
  if (minLength < 0 || maxLength < 0) {
    throw new Error('minLength and maxLength must be non-negative numbers')
  }
  if (minLength > maxLength) {
    throw new Error('minLength cannot be greater than maxLength')
  }

  // Generate random length between min and max (inclusive)
  const length = Math.floor(Math.random() * (maxLength - minLength + 1)) + minLength

  // Generate random text of specified length
  const generatedText = getRandomText(length)

  // Store the generated text at the specified path
  setNestedValue(testData, storagePath, generatedText)

  // Return updated test data
  return testData
}

/**
 * Generate address data based on random yes/no
 * If yes: generates Google address and stores in GoogleSearch
 * If no: generates manual address details (Street Address 1, Street Address 2, City, State, Zip)
 * @param {Object} testData - Test data object to update
 * @returns {Object} Updated test data object with address information
 * @example generateAddressData(testData)
 */
export function generateAddressData(testData) {
 // const useGoogleSearch = getRandomYesNo()
 const useGoogleSearch = "no"
  if (useGoogleSearch === 'yes') {
    // Use real NJ addresses
    const njAddresses = [
      '1245 Maplewood Ave, Newark, NJ 07104',
      '87 Riverbend Drive, Jersey City, NJ 07305',
      '230 Liberty Court, Hoboken, NJ 07030',
      '56 Oak Ridge Lane, Edison, NJ 08817',
      '142 Pinecrest Way, Princeton, NJ 08540',
      '901 Garden State Blvd, Trenton, NJ 08608',
      '377 Brookside Terrace, Paterson, NJ 07503',
      '18 Valley View Road, Cherry Hill, NJ 08034',
      '744 Meadowbrook Street, Morristown, NJ 07960',
      '520 Lakeside Avenue, Atlantic City, NJ 08401'
    ]

    // Randomly select one address from the list
    const completeAddress = njAddresses[Math.floor(Math.random() * njAddresses.length)]

    // Update test data - store complete address directly in GoogleSearch
    testData.quoteLanding.AddressQuickSearch.GoogleSearch = useGoogleSearch
    testData.quoteLanding.AddressQuickSearch.GoogleAddress = completeAddress
  } else {
    // Generate manual address details - NJ state only
    const streetNumbers = ['123', '456', '789', '100', '200', '300', '500', '700']
    const streetNames = ['Main St', 'Oak Ave', 'Park Blvd', 'Elm St', 'Maple Dr', 'Cedar Ln', 'Pine Rd', 'First St']
    const cities = ['Newark', 'Jersey City', 'Paterson', 'Elizabeth', 'Edison', 'Woodbridge', 'Lakewood', 'Toms River', 'Hamilton', 'Trenton']
    const state = 'NJ'
    const aptNumbers = ['Apt 1', 'Apt 2', 'Unit 3', 'Suite 4', 'Apt 5', '', '', ''] // Some empty for Address 2

    const streetAddress1 = `${streetNumbers[Math.floor(Math.random() * streetNumbers.length)]} ${streetNames[Math.floor(Math.random() * streetNames.length)]}`
    const streetAddress2 = aptNumbers[Math.floor(Math.random() * aptNumbers.length)]
    const city = cities[Math.floor(Math.random() * cities.length)]
    const zip = Math.floor(Math.random() * 90000) + 10000

    testData.quoteLanding.AddressQuickSearch.GoogleSearch = useGoogleSearch
    testData.quoteLanding.AddressQuickSearch["Street Address 1"] = streetAddress1
    testData.quoteLanding.AddressQuickSearch["Street Address 2"] = streetAddress2
    testData.quoteLanding.AddressQuickSearch.City = city
    testData.quoteLanding.AddressQuickSearch.State = state
    testData.quoteLanding.AddressQuickSearch.Zip = zip.toString()
  }

  return testData
}
