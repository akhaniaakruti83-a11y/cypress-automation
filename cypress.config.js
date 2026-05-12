const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    defaultCommandTimeout: 10000,
    viewportWidth: 1440,
    viewportHeight: 900,
    chromeWebSecurity: false,
    screenshotOnRunFailure: true
  },
});