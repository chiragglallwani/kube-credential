# Issuance Service Testing Documentation

## Overview

This document outlines the comprehensive unit testing setup for the Kube Credential Issuance Service using Jest and TypeScript.

## Test Structure

```
src/
├── __tests__/
│   ├── setup.ts                           # Test setup and global mocks
│   ├── controllers/
│   │   └── credentialController.test.ts   # Controller layer tests
│   ├── database/
│   │   └── connection.test.ts             # Database connection tests
│   ├── integration/
│   │   └── credentialFlow.test.ts         # End-to-end integration tests
│   ├── middleware/
│   │   ├── errorHandler.test.ts           # Error handling middleware tests
│   │   └── validation.test.ts             # Validation middleware tests
│   ├── routes/
│   │   └── credentialRoutes.test.ts       # Route integration tests
│   └── services/
│       └── credentialService.test.ts      # Service layer tests
```

## Test Categories

### 1. Service Layer Tests (`src/__tests__/services/credentialService.test.ts`)

**Purpose**: Test the core business logic for credential management.

**Key Test Cases**:

- `checkCredentialExists()`: Database queries for existing credentials
- `createCredential()`: New credential creation with duplicate checking
- `getEncryptedData()`: Credential ID generation without database storage
- Error handling for database operations
- Edge cases and boundary conditions

**Coverage**: 100% of service methods and error scenarios

### 2. Controller Layer Tests (`src/__tests__/controllers/credentialController.test.ts`)

**Purpose**: Test HTTP request/response handling and service integration.

**Key Test Cases**:

- `issueCredential()`: HTTP endpoint handling
- Service integration and error propagation
- Request/response mapping
- Error response formatting
- Status code handling (201, 500)

**Coverage**: All controller methods and error paths

### 3. Database Connection Tests (`src/__tests__/database/connection.test.ts`)

**Purpose**: Test database connection management and migrations.

**Key Test Cases**:

- `runMigrations()`: Database migration execution
- `initializeDatabase()`: Table creation and setup
- `closeDatabase()`: Connection cleanup
- Error handling for database operations
- Connection string validation

**Coverage**: All database operations and error scenarios

### 4. Middleware Tests

#### Error Handler (`src/__tests__/middleware/errorHandler.test.ts`)

- Development vs production error messages
- Error response formatting
- Timestamp inclusion
- Status code handling

#### Validation (`src/__tests__/middleware/validation.test.ts`)

- Request body validation
- Schema parsing and error handling
- Error message formatting
- Valid data processing

### 5. Integration Tests (`src/__tests__/integration/credentialFlow.test.ts`)

**Purpose**: Test complete workflows and component interactions.

**Key Test Cases**:

- End-to-end credential creation flow
- Duplicate credential handling
- Database error propagation
- Service layer integration
- Consistent credential ID generation

### 6. Route Tests (`src/__tests__/routes/credentialRoutes.test.ts`)

**Purpose**: Test HTTP route configuration and request handling.

**Key Test Cases**:

- POST `/api/v1/credentials/issue` endpoint
- Request/response handling
- Error scenarios
- JSON parsing
- Content-Type handling

## Test Configuration

### Jest Configuration (`jest.config.ts`)

```typescript
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src"],
  testMatch: ["**/__tests__/**/*.ts", "**/?(*.)+(spec|test).ts"],
  transform: {
    "^.+\\.ts$": "ts-jest",
  },
  collectCoverageFrom: [
    "src/**/*.ts",
    "!src/**/*.d.ts",
    "!src/**/*.test.ts",
    "!src/**/*.spec.ts",
    "!src/index.ts",
  ],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],
  setupFilesAfterEnv: ["<rootDir>/src/__tests__/setup.ts"],
  moduleNameMapping: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
};
```

### Test Setup (`src/__tests__/setup.ts`)

- Global console mocking
- Environment variable configuration
- Database mocking (Drizzle ORM)
- Shared package mocking
- Test data setup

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
npm test credentialService.test.ts

# Run tests matching pattern
npm test -- --testNamePattern="createCredential"
```

### Coverage Requirements

- **Branches**: 80%
- **Functions**: 80%
- **Lines**: 80%
- **Statements**: 80%

## Mocking Strategy

### Database Mocking

- Drizzle ORM operations are mocked
- Database queries return predictable results
- Error scenarios are simulated
- Connection management is mocked

### Service Mocking

- External dependencies are mocked
- Service methods return controlled responses
- Error conditions are simulated
- Integration points are isolated

### Shared Package Mocking

- `@kube-credential/shared` functions are mocked
- Schema validation is simulated
- Type definitions are preserved

## Test Data

### Valid Test Data

```typescript
const validAadhaarData = {
  fullName: "John Doe",
  gender: "Male",
  dob: "1990-01-01",
  aadhaarNumber: "123456789012",
  address: "123 Main Street, City, State - 12345",
};
```

### Mock Database Responses

```typescript
const mockCredential = {
  id: "1",
  credentialId: "cred_123456789012",
  holderName: "John Doe",
  gender: "Male",
  dateOfBirth: "1990-01-01",
  address: "123 Main Street, City, State - 12345",
  issuedAt: new Date("2023-01-01"),
  issuedBy: "test-pod",
  createdAt: new Date("2023-01-01"),
};
```

## Key Testing Patterns

### 1. Service Testing

- Mock database operations
- Test business logic in isolation
- Verify error handling
- Test edge cases

### 2. Controller Testing

- Mock service dependencies
- Test HTTP request/response handling
- Verify error propagation
- Test status codes

### 3. Integration Testing

- Test complete workflows
- Verify component interactions
- Test error scenarios end-to-end
- Validate data flow

### 4. Middleware Testing

- Test request/response modification
- Verify error handling
- Test validation logic
- Check response formatting

## Best Practices

1. **Isolation**: Each test is independent and doesn't affect others
2. **Mocking**: External dependencies are properly mocked
3. **Coverage**: All code paths are tested
4. **Error Scenarios**: Both success and failure cases are covered
5. **Integration**: End-to-end workflows are tested
6. **Maintainability**: Tests are readable and maintainable

## Troubleshooting

### Common Issues

1. **Import Errors**: Check module name mapping in Jest config
2. **Mock Issues**: Verify mock setup in test files
3. **Database Errors**: Ensure database operations are properly mocked
4. **Type Errors**: Check TypeScript configuration

### Debug Commands

```bash
# Debug specific test
npm test -- --verbose credentialService.test.ts

# Debug with console output
npm test -- --verbose --no-coverage

# Check test environment
npm test -- --listTests
```

## Maintenance

- Update tests when adding new features
- Maintain test data consistency
- Review coverage reports regularly
- Update mocks when APIs change
- Keep test descriptions current

## Dependencies

### Testing Dependencies

- `jest`: Testing framework
- `ts-jest`: TypeScript support for Jest
- `supertest`: HTTP assertion library
- `@types/jest`: TypeScript definitions for Jest
- `@types/supertest`: TypeScript definitions for Supertest

### Mock Dependencies

- Database operations (Drizzle ORM)
- External services
- Shared packages
- Environment variables
