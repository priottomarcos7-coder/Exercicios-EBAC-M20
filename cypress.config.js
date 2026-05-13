const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },

    baseUrl: "http://frontend:8084",

    chromeWebSecurity: false,
    video: true,
    screenshotOnRunFailure: true
  },
});