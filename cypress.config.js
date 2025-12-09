// cypress.config.js
const { defineConfig } = require('cypress')
module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8080', // Configure aqui o endereço da sua página web local
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
})