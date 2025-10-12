import "@testing-library/jest-dom";

// Mock environment variables
process.env.NEXT_PUBLIC_ISSUANCE_SERVICE_URL = "http://localhost:3001";
process.env.NEXT_PUBLIC_VERIFICATION_SERVICE_URL = "http://localhost:3002";

// Mock fetch globally
global.fetch = jest.fn();

// Mock console methods to reduce noise in tests
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};
