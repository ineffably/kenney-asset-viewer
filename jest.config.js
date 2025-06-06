/** @type {import('jest').Config} */
export default {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'jest-environment-jsdom',
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  setupFilesAfterEnv: ['<rootDir>/tests/setupTests.ts'],
  
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', {
      useESM: true,
      tsconfig: {
        esModuleInterop: true,
      },
    }],
  },
  
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  testMatch: ['<rootDir>/tests/**/*.(test|spec).(ts|tsx)'],
  
  collectCoverageFrom: [
    'src/**/*.(ts|tsx)',
    '!src/**/*.d.ts',
    '!src/main.tsx',
  ],
  
  moduleNameMapper: {
    // Handle relative imports with .js extensions
    '^(\\.{1,2}/.*)\\.js$': '$1',
    // CSS imports - use reliable mock instead of identity-obj-proxy
    '\\.(css|less|scss|sass)$': '<rootDir>/tests/__mocks__/styleMock.js',
    // Your existing mock
    '^@google/model-viewer$': '<rootDir>/tests/__mocks__/@google/model-viewer.js',
  },
  
  transformIgnorePatterns: [
    'node_modules/(?!(@google/model-viewer|wouter)/)'
  ],
  
  testEnvironmentOptions: {
    customExportConditions: ['node', 'node-addons'],
  },
};