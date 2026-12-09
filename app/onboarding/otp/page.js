"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { IconCircleCheckFilled } from "@tabler/icons-react";
import { useAtomValue } from "jotai";
import { useEffect, useRef, useState } from "react";
import Button from "../../components/Button";
import NavBar from "../../components/NavBar";
import OTPField from "../../components/OTPField";
import { toast } from "../../components/Toast";
import { onboardingMobileAtom } from "../../state/onboarding";

// OTP manual entry (Figma: Onboarding › 10-2-4-OTP-Manual-Entry, node 9:6539).
// Reached from "Continue" on /privacy-review/documents-consents. The code is
// "sent" on arrival; a countdown runs until it can be resent.
//
// Prototype only: 000000 fails, any other 6-digit code verifies.

const OTP_LENGTH = 6;
const RESEND_SECONDS = 60;
const WRONG_CODE = "000000";
const SAMPLE_MOBILE = "9876554793";

const formatMobile = (m) => `+91 ${m.slice(0, 5)} ${m.slice(5)}`;
const formatTime = (s) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export default function OnboardingOtp() {
  const stored = useAtomValue(onboardingMobileAtom);
  const mobile = /^\d{10}$/.test(stored) ? stored : SAMPLE_MOBILE;

  const [code, setCode] = useState("");
  // null | "verifying" | "error" | "verified"
  const [status, setStatus] = useState(null);
  const [resendIn, setResendIn] = useState(RESEND_SECONDS);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Resend countdown.
  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const complete = code.length === OTP_LENGTH;
  const verified = status === "verified";

  const changeCode = (next) => {
    setCode(next);
    if (status === "error") setStatus(null);
  };

  const verify = () => {
    setStatus("verifying");
    timer.current = setTimeout(() => {
      if (code === WRONG_CODE) {
        setStatus("error");
        return;
      }
      setStatus("verified");
      toast.add({
        title: "Mobile number verified",
        data: { icon: IconCircleCheckFilled },
      });
    }, 900);
  };

  const resend = () => {
    setCode("");
    setStatus(null);
    setResendIn(RESEND_SECONDS);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <NavBar backHref="/privacy-review/documents-consents" />

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        <header className="flex flex-col gap-2 px-4 py-2 text-center">
          <h1 className="text-[24px] leading-8 font-bold text-content-primary">
            Enter 6 digit OTP
          </h1>
          <p className="text-xs/5 text-content-secondary">
            We just sent a OTP to your mobile number
            <br />
            <span className="tabular-nums">{formatMobile(mobile)}</span>
          </p>
        </header>

        <div className="flex flex-col items-center gap-5 px-4 pt-8">
          <OTPField
            value={code}
            onChange={changeCode}
            length={OTP_LENGTH}
            status={status === "error" || verified ? status : null}
            error="That code didn’t match. Check it and try again."
            label={`One-time passcode sent to ${formatMobile(mobile)}`}
            className="flex flex-col items-center [&_input]:font-normal"
          />

          <p
            aria-live="polite"
            className="flex min-h-5 items-center gap-2 text-xs/5"
          >
            {verified ? (
              <span className="font-semibold text-content-postive">
                Mobile number verified
              </span>
            ) : resendIn > 0 ? (
              <>
                <span
                  aria-hidden="true"
                  className="size-4 animate-spin rounded-full border-2 border-border-primary border-t-content-brand"
                />
                <span className="text-content-secondary">
                  Waiting for OTP...
                </span>
                <span className="font-semibold text-content-primary tabular-nums">
                  {formatTime(resendIn)}
                </span>
              </>
            ) : (
              <>
                <span className="text-content-secondary">
                  Didn’t get the OTP?
                </span>
                <BaseButton
                  onClick={resend}
                  className="cursor-pointer rounded font-semibold text-content-brand outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
                >
                  Resend OTP
                </BaseButton>
              </>
            )}
          </p>
        </div>
      </div>

      <div className="flex flex-col p-4 pb-[max(1rem,var(--safe-bottom))]">
        <Button
          disabled={!complete || status === "verifying" || verified}
          onClick={verify}
        >
          {status === "verifying" ? "Verifying…" : "Verify OTP"}
        </Button>
      </div>
    </div>
  );
}
