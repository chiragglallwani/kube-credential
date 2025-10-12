"use server";
import { issueCredential } from "@/modules/credentials-issue/service";
import { AadhaarFormData } from "@/types/types";

export const issueCredentialAction = async (aadhaarData: AadhaarFormData) => {
  const response = await issueCredential(aadhaarData);
  return response;
};
