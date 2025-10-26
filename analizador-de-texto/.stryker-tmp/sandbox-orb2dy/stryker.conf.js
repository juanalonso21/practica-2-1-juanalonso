
/**
 * @type {import('@stryker-mutator/api/core').StrykerOptions}
 */
// @ts-nocheck

module.exports = {
  _comment: 
    "This config was generated with 'stryker init'. Please take a look at: https://stryker-mutator.io/docs/stryker-js/configuration/",
  packageManager: "npm",
  reporters: ["html", "clear-text", "progress"],
  testRunner: "jest",
  coverageAnalysis: "perTest",
  jest: {
    projectType: "custom",
    config: {
      testMatch: ["<rootDir>/tests/**/*.test.ts"],
      moduleNameMapper: {
        "^(.+)\.js$": "$1"
      }
    }
  },
  tsconfigFile: "tsconfig.json",
  mutate: ["src/**/*.ts"],
  mutate: ["src/**/*.ts"],
};
