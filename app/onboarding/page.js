"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { useSetAtom } from "jotai";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import BottomSheet from "../components/BottomSheet";
import Button from "../components/Button";
import Checkbox from "../components/Checkbox";
import TextField from "../components/TextField";
import { privacyPolicyUrl } from "../content/privacyPolicy";
import { termsUrl } from "../content/termsAndConditions";
import { onboardingMobileAtom } from "../state/onboarding";

const MARKETING_FULL =
  "I agree to receive promotional communications, offers, updates and information about products and services offered by LazyPay through SMS, WhatsApp, email, phone calls and app notifications.";

export default function OnboardingMobile() {
  const router = useRouter();
  const marketingId = useId();
  const [mobile, setMobile] = useState("");
  // Marketing is opt-in: unticked by default, and not needed to continue.
  const [marketing, setMarketing] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const saveMobile = useSetAtom(onboardingMobileAtom);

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

        <div className="flex items-start gap-2">
          <Checkbox
            id={marketingId}
            checked={marketing}
            // Ticking opens the sheet, whose "I agree" ticks it; unticking
            // withdraws straight away.
            onCheckedChange={(next) =>
              next ? setDetailsOpen(true) : setMarketing(false)
            }
            className="-mt-0.5"
          />
          <p className="text-[12px] leading-5 text-content-secondary">
            <label htmlFor={marketingId} className="cursor-pointer">
              Send me offers and updates from LazyPay.
            </label>{" "}
            <BaseButton
              onClick={() => setDetailsOpen(true)}
              className="cursor-pointer rounded font-semibold text-content-brand outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
            >
              Details
            </BaseButton>
          </p>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3 px-4 pt-4 pb-[max(1rem,var(--safe-bottom))]">
        {/* Agreement sits above the button so it's read before tapping. */}
        <p className="text-center text-[12px] leading-4 text-content-secondary">
          By tapping Get started, you agree to the{" "}
          <a
            href={privacyPolicyUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded underline underline-offset-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
          >
            Privacy Policy
          </a>{" "}
          and{" "}
          <a
            href={termsUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded underline underline-offset-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
          >
            Terms &amp; Conditions
          </a>
        </p>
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

      <BottomSheet
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        title="Offers and updates"
      >
        <div className="flex flex-col gap-5 pb-[var(--safe-bottom)]">
          <p className="text-[14px] leading-5 text-content-secondary">
            {MARKETING_FULL}
          </p>
          <p className="text-[14px] leading-5 text-content-secondary">
            This consent is voluntary and is not a condition for using LazyPay
            services. I can withdraw my consent at any time through my
            communication preferences in the app.
          </p>
          {/* The sheet's answer sets the checkbox. */}
          <div className="flex flex-col gap-3">
            <Button
              onClick={() => {
                setMarketing(true);
                setDetailsOpen(false);
              }}
            >
              I agree
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setMarketing(false);
                setDetailsOpen(false);
              }}
            >
              I disagree
            </Button>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
}
