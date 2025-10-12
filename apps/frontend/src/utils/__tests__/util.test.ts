import { formatAadhaar, genders, safeDate, parseDate } from "../util";

describe("Utility Functions", () => {
  describe("formatAadhaar", () => {
    it("should format 12-digit Aadhaar number with spaces", () => {
      expect(formatAadhaar("123456789012")).toBe("1234 5678 9012");
    });

    it("should handle partial Aadhaar numbers", () => {
      expect(formatAadhaar("12345678")).toBe("1234 5678");
      expect(formatAadhaar("1234")).toBe("1234");
    });

    it("should remove non-digit characters and format", () => {
      expect(formatAadhaar("1234-5678-9012")).toBe("1234 5678 9012");
      expect(formatAadhaar("1234 5678 9012")).toBe("1234 5678 9012");
    });

    it("should limit to 12 digits maximum", () => {
      expect(formatAadhaar("1234567890123456")).toBe("1234 5678 9012");
    });

    it("should handle empty string", () => {
      expect(formatAadhaar("")).toBe("");
    });

    it("should handle string with only non-digits", () => {
      expect(formatAadhaar("abc-def-ghi")).toBe("");
    });
  });

  describe("genders", () => {
    it("should contain all required gender options", () => {
      expect(genders).toHaveLength(3);
      expect(genders).toEqual([
        { value: "Male", label: "Male" },
        { value: "Female", label: "Female" },
        { value: "Other", label: "Other" },
      ]);
    });
  });

  describe("safeDate", () => {
    it("should format valid YYYY-MM-DD date to DD/MM/YYYY", () => {
      expect(safeDate("2023-12-25")).toBe("25/12/2023");
      expect(safeDate("2001-01-03")).toBe("03/01/2001");
    });

    it("should return default format for invalid date format", () => {
      expect(safeDate("invalid-date")).toBe("DD/MM/YYYY");
      expect(safeDate("2023/12/25")).toBe("DD/MM/YYYY");
      expect(safeDate("25-12-2023")).toBe("DD/MM/YYYY");
    });

    it("should return default format for invalid date values", () => {
      expect(safeDate("2023-13-01")).toBe("DD/MM/YYYY"); // Invalid month
      expect(safeDate("2023-12-32")).toBe("DD/MM/YYYY"); // Invalid day
      expect(safeDate("2023-02-30")).toBe("DD/MM/YYYY"); // Invalid day for February
      expect(safeDate("2023-04-31")).toBe("DD/MM/YYYY"); // Invalid day for April
    });

    it("should handle leap year dates correctly", () => {
      expect(safeDate("2024-02-29")).toBe("29/02/2024"); // Valid leap year
      expect(safeDate("2023-02-29")).toBe("DD/MM/YYYY"); // Invalid leap year
      expect(safeDate("2000-02-29")).toBe("29/02/2000"); // Valid leap year (divisible by 400)
    });

    it("should handle edge case dates", () => {
      expect(safeDate("2023-01-01")).toBe("01/01/2023"); // First day of year
      expect(safeDate("2023-12-31")).toBe("31/12/2023"); // Last day of year
      expect(safeDate("2023-06-30")).toBe("30/06/2023"); // Last day of June
      expect(safeDate("2023-06-31")).toBe("DD/MM/YYYY"); // Invalid day for June
    });

    it("should handle empty string", () => {
      expect(safeDate("")).toBe("DD/MM/YYYY");
    });

    it("should handle boundary year values", () => {
      expect(safeDate("1900-01-01")).toBe("01/01/1900"); // Very old date
      expect(safeDate("2100-12-31")).toBe("31/12/2100"); // Future date
      expect(safeDate("0000-01-01")).toBe("DD/MM/YYYY"); // Invalid year
    });
  });

  describe("parseDate", () => {
    it("should format date to DD MMM YYYY format", () => {
      expect(parseDate("2023-12-25T10:30:00.000Z")).toBe("25 Dec 2023");
      expect(parseDate("2001-01-03T00:00:00.000Z")).toBe("03 Jan 2001");
    });

    it("should handle different date formats", () => {
      expect(parseDate("2023-12-25")).toBe("25 Dec 2023");
      expect(parseDate("2023-06-15")).toBe("15 Jun 2023");
    });

    it("should handle invalid date strings gracefully", () => {
      expect(parseDate("invalid-date")).toBe("Invalid Date");
    });
  });
});
