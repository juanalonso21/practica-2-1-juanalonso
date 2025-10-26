// @ts-nocheck
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    testMatch: ['**/tests/**/*.test.ts'],
  testEnvironment: "jsdom",
  testPathIgnorePatterns: ["/node_modules/", "/.stryker-tmp/"],
  moduleFileExtensions: ["ts", "js", "json", "node"],
  moduleNameMapper: {
    "^(.+)\.js$": "$1",
  },
};
