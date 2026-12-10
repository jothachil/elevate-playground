"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { IconHelpCircle } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import BottomSheet from "../../components/BottomSheet";
import Button from "../../components/Button";
import NavBar from "../../components/NavBar";
import TextField from "../../components/TextField";

// LP — PAN form (Figma 3058:17801). The PAN is checked as it's typed; the
// help icon opens a sheet.

const PAN_PATTERN = /^[A-Z]{5}\d{4}[A-Z]$/;

const sheets = {
  help: {
    title: "What’s a PAN?",
    body: [
      "Your Permanent Account Number is the 10-character ID printed on your PAN card, like ABCDE1234F.",
      "We use it to verify your identity and check your credit history.",
    ],
  },
};

export default function PanForm() {
  const router = useRouter();
  const [pan, setPan] = useState("");
  const [sheet, setSheet] = useState(null);

  const isValid = PAN_PATTERN.test(pan);
  const error = pan.length === 10 && !isValid ? "Enter a valid PAN" : "";
  const current = sheets[sheet];

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <NavBar backHref="/onboarding" />

      <header className="flex flex-col gap-2 px-4 py-2 text-center">
        <h1 className="text-[24px] leading-8 font-bold text-content-primary">
          Fill in your PAN
        </h1>
        <p className="text-[14px] leading-5 text-content-secondary">
          We’ll use this information for your KYC
        </p>
      </header>

      <div className="px-4 pt-8">
        <TextField
          label="PAN"
          value={pan}
          onChange={(next) =>
            setPan(
              next
                .toUpperCase()
                .replace(/[^A-Z0-9]/g, "")
                .slice(0, 10),
            )
          }
          error={error}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={10}
          trailing={
            <BaseButton
              aria-label="What’s a PAN?"
              onClick={() => setSheet("help")}
              className="-m-2 inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-content-primary outline-none focus-visible:outline-2 focus-visible:outline-border-selected"
            >
              <IconHelpCircle size={24} stroke={2} aria-hidden="true" />
            </BaseButton>
          }
        />
      </div>

      <div className="mt-auto flex flex-col gap-4 px-4 pt-4 pb-[max(1rem,var(--safe-bottom))]">
        <Button
          disabled={!isValid}
          onClick={() => router.push("/privacy-review/documents-payu-consents")}
        >
          Proceed
        </Button>
      </div>

      <BottomSheet
        open={sheet !== null}
        onOpenChange={(open) => !open && setSheet(null)}
        title={current?.title ?? ""}
      >
        <div className="flex flex-col gap-5 pb-[var(--safe-bottom)]">
          <div className="flex flex-col gap-3 text-[14px] leading-5 text-content-secondary">
            {current?.body.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <Button onClick={() => setSheet(null)}>Ok, got it</Button>
        </div>
      </BottomSheet>
    </div>
  );
}
