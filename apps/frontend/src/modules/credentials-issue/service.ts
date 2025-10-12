import { AadhaarFormData } from "@/types/types";

export const issueCredential = async (aadhaarData: AadhaarFormData) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_ISSUANCE_SERVICE_URL}/api/v1/credentials/issue`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ aadhaarData }),
    },
  );
  return response.json();
};
