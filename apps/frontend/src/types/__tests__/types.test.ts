import { AadhaarSchema, VerificationSchema } from "../types";

describe("Schema Validation", () => {
  describe("AadhaarSchema", () => {
    const validAadhaarData = {
      fullName: "John Doe",
      gender: "Male",
      dob: "1990-01-01",
      aadhaarNumber: "123456789012",
      address: "123 Main Street, City, State - 12345",
    };

    it("should validate correct Aadhaar data", () => {
      const result = AadhaarSchema.safeParse(validAadhaarData);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toEqual(validAadhaarData);
      }
    });

    it("should validate with spaces in Aadhaar number", () => {
      const dataWithSpaces = {
        ...validAadhaarData,
        aadhaarNumber: "1234 5678 9012",
      };
      const result = AadhaarSchema.safeParse(dataWithSpaces);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.aadhaarNumber).toBe("123456789012");
      }
    });

    it("should reject invalid full name", () => {
      const invalidData = { ...validAadhaarData, fullName: "A" };
      const result = AadhaarSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Full Name is required");
      }
    });

    it("should reject too long full name", () => {
      const invalidData = {
        ...validAadhaarData,
        fullName:
          "This is a very long name that exceeds the maximum length allowed",
      };
      const result = AadhaarSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          "Name is tool long, keep only first name and last name",
        );
      }
    });

    it("should reject invalid gender", () => {
      const invalidData = { ...validAadhaarData, gender: "Invalid" };
      const result = AadhaarSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Select gender");
      }
    });

    it("should reject invalid date format", () => {
      const invalidData = { ...validAadhaarData, dob: "01-01-1990" };
      const result = AadhaarSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          "Date of Birth is required",
        );
      }
    });

    it("should reject invalid Aadhaar number length", () => {
      const invalidData = { ...validAadhaarData, aadhaarNumber: "12345678901" };
      const result = AadhaarSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("12 digits required");
      }
    });

    it("should reject Aadhaar number with letters", () => {
      const invalidData = {
        ...validAadhaarData,
        aadhaarNumber: "12345678901a",
      };
      const result = AadhaarSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("12 digits required");
      }
    });

    it("should reject short address", () => {
      const invalidData = { ...validAadhaarData, address: "Short" };
      const result = AadhaarSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Address is required");
      }
    });

    it("should reject long address", () => {
      const invalidData = {
        ...validAadhaarData,
        address:
          "This is a very long address that exceeds the maximum length allowed for the address field in the form validation",
      };
      const result = AadhaarSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Address is too long");
      }
    });
  });

  describe("VerificationSchema", () => {
    it("should validate correct Aadhaar number", () => {
      const result = VerificationSchema.safeParse({
        aadhaarNumber: "123456789012",
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.aadhaarNumber).toBe("123456789012");
      }
    });

    it("should validate Aadhaar number with spaces", () => {
      const result = VerificationSchema.safeParse({
        aadhaarNumber: "1234 5678 9012",
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.aadhaarNumber).toBe("123456789012");
      }
    });

    it("should reject invalid Aadhaar number length", () => {
      const result = VerificationSchema.safeParse({
        aadhaarNumber: "12345678901",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("12 digits required");
      }
    });

    it("should reject Aadhaar number with letters", () => {
      const result = VerificationSchema.safeParse({
        aadhaarNumber: "12345678901a",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("12 digits required");
      }
    });

    it("should reject empty Aadhaar number", () => {
      const result = VerificationSchema.safeParse({ aadhaarNumber: "" });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("12 digits required");
      }
    });
  });
});
