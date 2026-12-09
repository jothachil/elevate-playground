"use client";

import { useSetAtom } from "jotai";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import Button from "../components/Button";
import Checkbox from "../components/Checkbox";
import TextField from "../components/TextField";
import { onboardingMobileAtom } from "../state/onboarding";

export default function OnboardingMobile() {
  const router = useRouter();
  const whatsappId = useId();
  const [mobile, setMobile] = useState("");
  const saveMobile = useSetAtom(onboardingMobileAtom);
  const [whatsapp, setWhatsapp] = useState(true);

  const isValid = /^[6-9]\d{9}$/.test(mobile);
  const error =
    mobile.length === 10 && !isValid ? "Enter a valid mobile number" : "";

  return (
    <div className="flex flex-1 flex-col">
      {/* App bar — empty in this step, reserves the header height. */}
      <div className="h-14 shrink-0" />

      <header className="flex flex-col gap-2 px-4 py-2 text-center">
        <h1 className="text-[24px] leading-8 font-bold text-content-primary">
          India’s credit super app
        </h1>
        <p className="text-[14px] leading-5 text-content-secondary">
          Pay later for everything, everywhere
        </p>
      </header>

      <div className="flex flex-col gap-4 px-4 pt-6">
        <TextField
          label="Mobile number"
          prefix="+91"
          value={mobile}
          onChange={(next) => setMobile(next.replace(/\D/g, "").slice(0, 10))}
          error={error}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={10}
        />

        <div className="flex items-center gap-1.5">
          <Checkbox
            id={whatsappId}
            checked={whatsapp}
            onCheckedChange={setWhatsapp}
          />
          <label
            htmlFor={whatsappId}
            className="flex cursor-pointer items-center gap-0.5 text-[12px] leading-4 text-content-secondary"
          >
            Send me reminders and alerts on
            <Image
              src="/icons/whatsapp.svg"
              alt=""
              width={16}
              height={16}
              className="size-4 p-[2.5px]"
            />
            Whatsapp
          </label>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3 p-4">
        <Button
          disabled={!isValid}
          onClick={() => {
            saveMobile(mobile);
            router.push("/privacy-review/documents-consents");
          }}
        >
          Get started
        </Button>
      </div>
    </div>
  );
}
