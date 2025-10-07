import { safeDate } from "@/utils/util";
import { User } from "lucide-react";
import NationalEmblem from "@/assets/national-emblem.jpg";
import AadhaarLogo from "@/assets/aadhaar-logo.png";
import GOILOGO from "@/assets/goi-logo.png";
import Image from "next/image";

const cardShell =
  "py-2 w-[360px] h-[400px] sm:w-[420px] sm:h-[480px] sm:h-[380px] md:w-[460px] md:h-[380px] rounded-2xl overflow-hidden shadow-xl border border-black/10 bg-[linear-gradient(to_bottom,_#FFD6A5_0%,_white_33%,_white_66%,_#B8F1B0_100%)]";

export default function CardPreview({
  data,
}: {
  data: {
    fullName: string;
    gender: string;
    dob: string; // YYYY-MM-DD
    aadhaarFmt: string;
    address: string;
  };
}) {
  const dobIndia = safeDate(data.dob);

  return (
    <div className={cardShell}>
      {/* Top beige panel */}
      <div className="flex px-3 items-start justify-between gap-2">
        <div className="text-[11px] font-semibold tracking-tight text-neutral-900">
          <Image
            width={45}
            height={45}
            src={NationalEmblem}
            alt="National Emblem"
            className="rounded-full bg-transparent"
          />
        </div>
        <div className="text-[11px] flex-1 h-12 font-semibold tracking-tight text-neutral-900">
          <Image
            src={GOILOGO}
            alt="GOI Logo"
            className="rounded-full bg-transparent object-contain h-14 w-full"
          />
        </div>
        <Image
          width={50}
          height={50}
          src={AadhaarLogo}
          alt="Aadhaar Logo"
          className="mt-1 rounded-full h-12 w-12 border border-black/15 bg-neutral-100 shadow-inner object-contain"
        />
      </div>

      <div className="px-3 flex items-start gap-2 mt-4">
        <div className="h-32 w-28 border border-black/25">
          <div className="flex h-full w-full items-center justify-center bg-neutral-100">
            <User className="h-32 w-28 text-black" />
          </div>
        </div>
        <div className="flex flex-col align-start gap-1">
          <div className="flex gap-3 text-neutral-900">
            <p className="flex flex-col text-[1rem] text-neutral-700">Name:</p>
            <div className="text-[1rem] font-semibold">
              {data.fullName || "__________"}
            </div>
          </div>
          <div className="flex gap-3  text-neutral-900">
            <p className="flex flex-col text-[1rem] text-neutral-700">
              Gender:
            </p>
            <div className="text-[1rem] font-semibold">
              {data.gender || "__________"}
            </div>
          </div>
          <div className="flex gap-3  text-neutral-900">
            <p className="flex flex-col text-[1rem] text-neutral-700">DOB:</p>
            <div className="text-[1rem] font-semibold">
              {dobIndia || "YYYY-MM-DD"}
            </div>
          </div>
          <div className="flex gap-2 text-neutral-900">
            <p className="flex flex-col text-[1rem] text-neutral-700">
              Address:
            </p>
            <div className="text-[0.75rem] font-semibold line-clamp-2">
              {data.address || "__________"}
            </div>
          </div>
        </div>
      </div>

      {/* Center content (to the right of photo) */}
      <div className="relative z-10 grid grid-cols-[84px_1fr] gap-2 px-3 pt-2">
        <div /> {/* spacer for photo */}
        <div className="flex flex-col gap-1">
          <div className="grid grid-cols-2 gap-x-2 text-[11px]"></div>

          <div className="rounded border border-black/30 bg-white/80 p-2 text-[0.8rem] leading-snug text-neutral-800">
            <p className="mb-1 font-semibold">
              Aadhaar is proof of identity, not of citizenship.
            </p>
            <p className="text-neutral-700">
              आधार पहचान का प्रमाण है, नागरिकता का नहीं।
            </p>
          </div>
        </div>
      </div>

      <div className="mt-2 w-full flex justify-center">
        <p className="text-[1.25rem] font-bold tracking-[0.18em] text-neutral-900">
          {data.aadhaarFmt || "0000 0000 0000"}
        </p>
      </div>
      <hr className="my-2 border-1 border-red-500" />
      <div className="px-3">
        <p className="text-[1.4rem] font-bold text-black text-center">
          मेरा <span className="font-normal text-red-500">आधार </span>, मेरी
          पचान
        </p>
      </div>
    </div>
  );
}
