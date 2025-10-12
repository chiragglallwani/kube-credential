# Frontend Testing Documentation

## Overview

This document outlines the comprehensive unit testing setup for the Kube Credential frontend application using Jest and React Testing Library.

## Test Structure

```
src/
├── __tests__/
│   ├── integration.test.ts      # Integration tests
│   └── setup.test.ts            # Test setup verification
├── components/
│   └── __tests__/
│       └── Response.test.tsx    # Response component tests
├── lib/
│   └── __tests__/
│       └── utils.test.ts        # Utility function tests
├── modules/
│   ├── credentials-issue/
│   │   └── __tests__/
│   │       ├── action.test.ts   # Server action tests
│   │       └── service.test.ts  # Service layer tests
│   └── verifications/
│       └── __tests__/
│           ├── action.test.ts   # Server action tests
│           └── service.test.ts  # Service layer tests
├── types/
│   └── __tests__/
│       └── types.test.ts        # Schema validation tests
└── utils/
    └── __tests__/
        └── util.test.ts         # Utility function tests
```

## Test Categories

### 1. Utility Function Tests (`src/utils/__tests__/util.test.ts`)

**Purpose**: Test core utility functions for data formatting and manipulation.

**Key Test Cases**:

- `formatAadhaar()`: Aadhaar number formatting with spaces
- `safeDate()`: Date formatting and validation
- `parseDate()`: Date parsing and display formatting
- `genders`: Gender options validation

**Coverage**: 100% of utility functions

### 2. Schema Validation Tests (`src/types/__tests__/types.test.ts`)

**Purpose**: Test Zod schema validation for form data.

**Key Test Cases**:

- **AadhaarSchema**: Complete form validation
  - Valid data acceptance
  - Invalid field rejection (name, gender, date, Aadhaar, address)
  - Edge cases (min/max lengths, format validation)
- **VerificationSchema**: Aadhaar number validation
  - Valid Aadhaar number acceptance
  - Invalid format rejection
  - Space handling

**Coverage**: All validation rules and edge cases

### 3. Service Layer Tests

#### Credential Issue Service (`src/modules/credentials-issue/__tests__/service.test.ts`)

**Purpose**: Test API communication for credential issuance.

**Key Test Cases**:

- Successful credential creation
- Duplicate credential handling
- Server error responses
- Network error handling
- Environment variable configuration

#### Verification Service (`src/modules/verifications/__tests__/service.test.ts`)

**Purpose**: Test API communication for credential verification.

**Key Test Cases**:

- Successful credential verification
- Credential not found scenarios
- Server error handling
- Network error handling
- Different Aadhaar number formats

### 4. Action Layer Tests

#### Credential Issue Action (`src/modules/credentials-issue/__tests__/action.test.ts`)

**Purpose**: Test server actions for credential issuance.

**Key Test Cases**:

- Service integration
- Error propagation
- Response handling
- Exception management

#### Verification Action (`src/modules/verifications/__tests__/action.test.ts`)

**Purpose**: Test server actions for credential verification.

**Key Test Cases**:

- Service integration
- Error handling
- Response processing
- Input validation

### 5. Integration Tests (`src/__tests__/integration.test.ts`)

**Purpose**: Test complete data flows and component interactions.

**Key Test Cases**:

- Complete Aadhaar data flow (input → formatting → validation)
- Date handling flow
- Error handling across layers
- Edge case scenarios
- Boundary value testing

### 6. Setup Tests (`src/__tests__/setup.test.ts`)

**Purpose**: Verify test environment configuration.

**Key Test Cases**:

- Environment variable setup
- Global mocks configuration
- Next.js component mocking
- Console method mocking

## Test Configuration

### Jest Configuration (`jest.config.js`)

```javascript
const customJestConfig = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  testEnvironment: "jsdom",
  testPathIgnorePatterns: ["<rootDir>/.next/", "<rootDir>/node_modules/"],
  moduleNameMapping: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  collectCoverageFrom: [
    "src/**/*.{js,jsx,ts,tsx}",
    "!src/**/*.d.ts",
    "!src/**/*.stories.{js,jsx,ts,tsx}",
    "!src/**/index.{js,jsx,ts,tsx}",
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
};
```

### Test Setup (`jest.setup.js`)

- Next.js Image component mocking
- Environment variable configuration
- Global fetch mocking
- Console method mocking

## Running Tests

### Commands

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test util.test.ts

# Run tests matching pattern
npm test -- --testNamePattern="formatAadhaar"
```

### Coverage Requirements

- **Branches**: 80%
- **Functions**: 80%
- **Lines**: 80%
- **Statements**: 80%

## Mocking Strategy

### Global Mocks

- `fetch`: Mocked for API testing
- `console`: Mocked to reduce test noise
- `next/image`: Mocked for component testing

### Service Mocks

- API services are mocked in action tests
- Network responses are simulated
- Error scenarios are tested

## Test Data

### Valid Test Data

```javascript
const validAadhaarData = {
  fullName: "John Doe",
  gender: "Male",
  dob: "1990-01-01",
  aadhaarNumber: "123456789012",
  address: "123 Main Street, City, State - 12345",
};
```

### Invalid Test Data

- Short names, long names
- Invalid genders
- Wrong date formats
- Invalid Aadhaar numbers
- Short/long addresses

## Best Practices

1. **Descriptive Test Names**: Clear, specific test descriptions
2. **Arrange-Act-Assert**: Consistent test structure
3. **Mock Isolation**: Each test has clean mocks
4. **Edge Case Coverage**: Boundary values and error conditions
5. **Integration Testing**: End-to-end data flow validation
6. **Error Scenarios**: Comprehensive error handling tests

## Maintenance

- Update tests when adding new features
- Maintain test data consistency
- Review coverage reports regularly
- Update mocks when APIs change
- Keep test descriptions current

## Troubleshooting

### Common Issues

1. **Import Errors**: Check module name mapping in Jest config
2. **Mock Issues**: Verify mock setup in jest.setup.js
3. **Coverage Issues**: Check collectCoverageFrom patterns
4. **Environment Variables**: Ensure proper setup in test files

### Debug Commands

```bash
# Debug specific test
npm test -- --verbose util.test.ts

# Debug with console output
npm test -- --verbose --no-coverage

# Check test environment
npm test setup.test.ts
```
