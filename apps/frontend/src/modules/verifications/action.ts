"use server";

import { verifyCredential } from "@/modules/verifications/service";

export const verifyCredentialAction = async (aadhaarNumber: string) => {
  const response = await verifyCredential(aadhaarNumber);
  return response;
};
