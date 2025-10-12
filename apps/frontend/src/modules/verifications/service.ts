export const verifyCredential = async (aadhaarNumber: string) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_VERIFICATION_SERVICE_URL}/api/v1/verification/verify`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ aadhaarNumber }),
    },
  );
  return response.json();
};
