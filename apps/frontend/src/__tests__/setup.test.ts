describe("Test Setup", () => {
  it("should have proper environment variables set", () => {
    expect(process.env.NEXT_PUBLIC_ISSUANCE_SERVICE_URL).toBeDefined();
    expect(process.env.NEXT_PUBLIC_VERIFICATION_SERVICE_URL).toBeDefined();
  });

  it("should have fetch mocked globally", () => {
    expect(global.fetch).toBeDefined();
    expect(jest.isMockFunction(global.fetch)).toBe(true);
  });

  it("should have console methods mocked", () => {
    expect(console.log).toBeDefined();
    expect(jest.isMockFunction(console.log)).toBe(true);
    expect(console.error).toBeDefined();
    expect(jest.isMockFunction(console.error)).toBe(true);
  });
});
