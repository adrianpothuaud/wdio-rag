export const config: WebdriverIO.Config = {
  capabilities: [{
    browserName: "chrome"
  }],
  framework: "mocha",
  logLevel: "error",
  mochaOpts: {
    ui: "bdd",
    timeout: 60000
  },
  reporters: [
    "spec"
  ],
  runner: "local",
  specs: [
    "./specs/**/*.test.ts"
  ]
}