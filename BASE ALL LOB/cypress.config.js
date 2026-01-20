const { defineConfig } = require("cypress");

module.exports = defineConfig({
  // Test execution settings
  e2e: {
    // Base URL
    //baseUrl: "https://ctsdiep2devstorage.z13.web.core.windows.net/COGIBASE/",
    
    // Disable Chrome web security to allow cross-origin navigation
    chromeWebSecurity: false,
    
    // Test file patterns
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    
    // Support file location
    supportFile: "cypress/support/e2e.js",
    
    // Fixtures folder
    fixturesFolder: "cypress/fixtures",
    
    // Viewport settings
    viewportWidth: 1920,
    viewportHeight: 1080,
    
    // Default command timeout (ms)
    defaultCommandTimeout: 10000,
    
    // Request timeout (ms)
    requestTimeout: 10000,
    
    // Response timeout (ms)
    responseTimeout: 30000,
    
    // Page load timeout (ms) - increased for slow-loading pages
    pageLoadTimeout: 120000,

    // Video recording - DISABLED
    video: false,

    // Screenshots - organized by LOB (HO)
    screenshotOnRunFailure: true,
    screenshotsFolder: "cypress/reports/HO/screenshots",

    // Trash assets before run
    trashAssetsBeforeRuns: true,

    // Number of times to retry a failed test
    retries: {
      runMode: 2,
      openMode: 0
    },

    // Experimental features
    experimentalStudio: false,

    // Setup node events
    setupNodeEvents(on, config) {
      // implement node event listeners here

      // Task for generating test reports
      on('task', {
        log(message) {
          console.log(message);
          return null;
        },
        // Task to write JSON data to file
        writeJsonFile({ filePath, data }) {
          const fs = require('fs');
          const path = require('path');
          try {
            const fullPath = path.join(__dirname, filePath);
            fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), 'utf8');
            return null;
          } catch (error) {
            console.error('Error writing JSON file:', error);
            return error;
          }
        }
      });

      return config;
    },
  },
  
  // Component testing (if needed)
  component: {
    devServer: {
      framework: "create-react-app",
      bundler: "webpack",
    },
  },
  
  // Reporter configuration - HO specific HTML reports
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports/HO/html",
    reportFilename: "HO-test-results",
    overwrite: false,
    html: true,
    json: true,
    timestamp: "yyyy-mm-dd_HH-MM-ss"
  }
});
