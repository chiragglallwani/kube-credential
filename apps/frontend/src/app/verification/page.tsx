"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Hash, Loader2, Search } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  VerificationSchema,
  VerificationFormData,
  ResponseType,
} from "@/types/types";
import { formatAadhaar, parseDate } from "@/utils/util";
import { verifyCredentialAction } from "@/modules/verifications/action";
import { useState, useTransition } from "react";
import { Response } from "@/components/Response";

export default function Verification() {
  const [isPending, startTransition] = useTransition();
  const [response, setResponse] = useState<ResponseType | null>(null);

  const {
    setValue,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<VerificationFormData>({
    resolver: zodResolver(VerificationSchema),
    defaultValues: {
      aadhaarNumber: "123412341234",
    },
    mode: "onChange",
  });

  const aadhaarFmt = formatAadhaar(watch("aadhaarNumber"));
  const onAadhaarInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 12);
    setValue("aadhaarNumber", digits, { shouldValidate: true });
  };

  const onSubmit = (data: VerificationFormData) => {
    startTransition(async () => {
      try {
        const result = await verifyCredentialAction(data.aadhaarNumber);
        const found = result.message === "Credential Verified Successfully";
        setResponse({
          success: found,
          message: result.message,
          credential: found
            ? {
                issuedBy: `credential issued by ${result.issuedBy}`,
                issuedAt: parseDate(result.timestamp),
              }
            : undefined,
        });
      } catch (error) {
        setResponse({
          success: false,
          message: "Failed to verify credential",
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    });
  };

  return (
    <div className="min-h-screen w-full bg-neutral-50 px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-2xl text-center font-semibold tracking-tight text-neutral-900">
          Verification of Aadhaar Card Credential
        </h1>

        <div className="max-w-lg mx-auto">
          {/* LEFT: FORM */}
          <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid grid-cols-1 gap-4"
              autoComplete="off"
            >
              {/* Aadhaar number */}
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-800">
                  Aadhaar Number
                </label>
                <div className="relative">
                  <Hash className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-70 text-neutral-900" />
                  <input
                    inputMode="numeric"
                    value={aadhaarFmt}
                    onChange={onAadhaarInput}
                    className="w-full rounded-lg border border-black/10 bg-white px-10 py-2 text-sm tracking-[0.18em] outline-none focus:border-emerald-500 text-neutral-900"
                    placeholder="1234 5678 9012"
                  />
                </div>
                {errors.aadhaarNumber && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.aadhaarNumber.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="mt-2 w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying Credential...
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4" />
                    Verify Credential
                  </>
                )}
              </button>
            </form>

            {/* RESPONSE DISPLAY */}
            {response && <Response output={response} />}
          </section>
        </div>
      </div>
    </div>
  );
}
