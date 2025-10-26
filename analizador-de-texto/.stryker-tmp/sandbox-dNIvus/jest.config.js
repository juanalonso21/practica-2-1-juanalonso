// @ts-nocheck
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  testMatch: [`${__dirname}/tests/**/*.test.ts`],
  moduleFileExtensions: ['ts', 'js', 'json', 'node'],
  testPathIgnorePatterns: [`${__dirname}/node_modules/`, `${__dirname}/.stryker-tmp/`],
  moduleNameMapper: {
    "^(.+)\.js$": "$1",
  },
};
