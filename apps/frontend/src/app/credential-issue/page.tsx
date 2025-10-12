"use client";
import CardPreview from "@/components/CardPreview";
import { Response } from "@/components/Response";
import { issueCredentialAction } from "@/modules/credentials-issue/action";
import { AadhaarFormData, AadhaarSchema, ResponseType } from "@/types/types";
import { formatAadhaar, genders, parseDate } from "@/utils/util";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Hash, MapPin, User2, Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";

export default function CredentialIssue() {
  const [isPending, startTransition] = useTransition();
  const [response, setResponse] = useState<ResponseType | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useForm<AadhaarFormData>({
    resolver: zodResolver(AadhaarSchema),
    defaultValues: {
      fullName: "Chirag Lalwani",
      gender: "Male",
      dob: "2001-01-03",
      aadhaarNumber: "123412341234",
      address:
        "B-203, Sunshine Residency, Chembur, Mumbai, Maharashtra - 400071",
    },
    mode: "onChange",
  });

  // Live watches
  const fullName = watch("fullName");
  const gender = watch("gender");
  const dob = watch("dob");
  const aadhaarRaw = watch("aadhaarNumber");
  const aadhaarFmt = formatAadhaar(aadhaarRaw);
  const address = watch("address");

  // keep input formatted as user types (without fighting cursor too much)
  const onAadhaarInput: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 12);
    setValue("aadhaarNumber", digits, { shouldValidate: true });
  };

  const onSubmit = (data: AadhaarFormData) => {
    startTransition(async () => {
      try {
        data.fullName = data.fullName.trim();
        data.address = data.address.trim();
        const result = await issueCredentialAction(data);
        const found = result.message === "Credential created successfully";
        setResponse({
          success: found,
          message: result.message,
          credential: found
            ? {
                issuedBy: `credential issued by ${result.credential.issuedBy}`,
                issuedAt: parseDate(result.credential.issuedAt),
              }
            : undefined,
        });
      } catch (error) {
        setResponse({
          success: false,
          message: "Failed to issue credential",
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    });
  };
  return (
    <div className="min-h-screen w-full bg-neutral-50 px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-2xl font-semibold tracking-tight text-neutral-900">
          Digital Aadhaar Card Credential Issuance
        </h1>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* LEFT: FORM */}
          <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid grid-cols-1 gap-4"
              autoComplete="off"
            >
              {/* Full Name */}
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-800">
                  Name
                </label>
                <div className="relative">
                  <User2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-70 text-neutral-900" />
                  <input
                    {...register("fullName")}
                    className="w-full rounded-lg border border-black/10 bg-white px-10 py-2 text-sm outline-none ring-0 placeholder:text-neutral-400  text-neutral-900 focus:border-emerald-500"
                    placeholder="Enter full name"
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* Gender */}
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-800">
                  Gender
                </label>
                <div className="flex gap-3">
                  {genders.map((g) => (
                    <label
                      key={g.value}
                      className="flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-2 text-sm hover:border-emerald-500"
                    >
                      <input
                        type="radio"
                        value={g.value}
                        {...register("gender")}
                      />
                      <span className="text-neutral-900">{g.label}</span>
                    </label>
                  ))}
                </div>
                {errors.gender && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.gender.message}
                  </p>
                )}
              </div>

              {/* DOB */}
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-800">
                  Date of Birth
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-100 text-neutral-900" />
                  <input
                    type="date"
                    {...register("dob")}
                    className="w-full rounded-lg border border-black/10 bg-white pl-10 pr-3 py-2 text-sm outline-none focus:border-emerald-500 text-neutral-900"
                  />
                </div>
                {errors.dob && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.dob.message}
                  </p>
                )}
              </div>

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

              {/* Address */}
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-800">
                  Address
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-3 h-4 w-4 opacity-70 text-neutral-900" />
                  <textarea
                    {...register("address")}
                    rows={4}
                    className="w-full resize-none rounded-lg border border-black/10 bg-white px-10 py-2 text-sm outline-none focus:border-emerald-500 text-neutral-900"
                    placeholder="House No, Street, Area, City, State - PIN"
                  />
                </div>
                {errors.address && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.address.message}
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
                    Issuing Credential...
                  </>
                ) : (
                  "Issue Credential"
                )}
              </button>
            </form>

            {/* RESPONSE DISPLAY */}
            {response && <Response output={response} />}
          </section>

          {/* RIGHT: PREVIEW */}
          <section className="flex items-start justify-center">
            <CardPreview
              data={{ fullName, gender, dob, aadhaarFmt, address }}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
