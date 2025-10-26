// @ts-nocheck
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  testMatch: ['**/tests/**/*.test.ts'],
  moduleFileExtensions: ['ts', 'js', 'json', 'node'],
  testPathIgnorePatterns: ["/node_modules/", "/.stryker-tmp/"],
  moduleNameMapper: {
    "^(.+)\.js$": "$1",
  },
};
