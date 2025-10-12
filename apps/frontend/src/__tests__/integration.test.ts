import { AadhaarSchema, VerificationSchema } from "@/types/types";
import { formatAadhaar, safeDate, parseDate } from "@/utils/util";

describe("Integration Tests", () => {
  describe("Aadhaar Data Flow", () => {
    it("should handle complete Aadhaar data flow from input to validation", () => {
      // Simulate user input with spaces
      const userInput = "1234 5678 9012";
      const formattedAadhaar = formatAadhaar(userInput);

      // Validate the formatted data
      const validationResult = AadhaarSchema.safeParse({
        fullName: "John Doe",
        gender: "Male",
        dob: "1990-01-01",
        aadhaarNumber: formattedAadhaar,
        address: "123 Main Street, City, State - 12345",
      });

      expect(formattedAadhaar).toBe("1234 5678 9012");
      expect(validationResult.success).toBe(true);
    });

    it("should handle date formatting in complete flow", () => {
      const dobInput = "1990-01-01";
      const formattedDate = safeDate(dobInput);
      const parsedDate = parseDate("1990-01-01T00:00:00.000Z");

      expect(formattedDate).toBe("01/01/1990");
      expect(parsedDate).toBe("01 Jan 1990");
    });

    it("should handle verification flow with formatted Aadhaar", () => {
      const userInput = "1234-5678-9012";
      const formattedAadhaar = formatAadhaar(userInput);

      const validationResult = VerificationSchema.safeParse({
        aadhaarNumber: formattedAadhaar,
      });

      expect(formattedAadhaar).toBe("1234 5678 9012");
      expect(validationResult.success).toBe(true);
      if (validationResult.success) {
        expect(validationResult.data.aadhaarNumber).toBe("123456789012");
      }
    });
  });

  describe("Error Handling Flow", () => {
    it("should handle invalid Aadhaar input gracefully", () => {
      const invalidInput = "abc-def-ghi";
      const formattedAadhaar = formatAadhaar(invalidInput);

      const validationResult = VerificationSchema.safeParse({
        aadhaarNumber: formattedAadhaar,
      });

      expect(formattedAadhaar).toBe("");
      expect(validationResult.success).toBe(false);
    });

    it("should handle invalid date input gracefully", () => {
      const invalidDate = "invalid-date";
      const formattedDate = safeDate(invalidDate);

      expect(formattedDate).toBe("DD/MM/YYYY");
    });

    it("should handle malformed Aadhaar data", () => {
      const malformedData = {
        fullName: "A", // Too short
        gender: "Invalid", // Invalid gender
        dob: "01-01-1990", // Wrong format
        aadhaarNumber: "123", // Too short
        address: "Short", // Too short
      };

      const validationResult = AadhaarSchema.safeParse(malformedData);
      expect(validationResult.success).toBe(false);

      if (!validationResult.success) {
        expect(validationResult.error.issues).toHaveLength(5);
      }
    });
  });

  describe("Edge Cases", () => {
    it("should handle maximum length inputs", () => {
      const maxName = "A".repeat(28);
      const maxAddress = "A".repeat(75);
      const maxAadhaar = "123456789012";

      const validationResult = AadhaarSchema.safeParse({
        fullName: maxName,
        gender: "Male",
        dob: "1990-01-01",
        aadhaarNumber: maxAadhaar,
        address: maxAddress,
      });

      expect(validationResult.success).toBe(true);
    });

    it("should handle minimum length inputs", () => {
      const minName = "AB";
      const minAddress = "A".repeat(10);
      const minAadhaar = "123456789012";

      const validationResult = AadhaarSchema.safeParse({
        fullName: minName,
        gender: "Female",
        dob: "1990-01-01",
        aadhaarNumber: minAadhaar,
        address: minAddress,
      });

      expect(validationResult.success).toBe(true);
    });

    it("should handle boundary date values", () => {
      const validBoundaryDates = [
        "1900-01-01", // Very old date
        "2024-12-31", // Recent date
        "2000-02-29", // Leap year
        "2024-02-29", // Leap year
      ];

      validBoundaryDates.forEach((date) => {
        const formatted = safeDate(date);
        expect(formatted).not.toBe("DD/MM/YYYY");
      });
    });

    it("should reject invalid date values", () => {
      const invalidDates = [
        "2023-13-01", // Invalid month
        "2023-12-32", // Invalid day
        "2023-02-30", // Invalid day for February
        "2023-04-31", // Invalid day for April
        "2023-02-29", // Invalid leap year
        "0000-01-01", // Invalid year
      ];

      invalidDates.forEach((date) => {
        const formatted = safeDate(date);
        expect(formatted).toBe("DD/MM/YYYY");
      });
    });
  });
});
