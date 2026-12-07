"use client";

import { ScrollArea } from "@base-ui/react/scroll-area";
import { IconCheck, IconCircleCheckFilled } from "@tabler/icons-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import BottomSheet from "../../components/BottomSheet";
import Button from "../../components/Button";
import Checkbox from "../../components/Checkbox";
import SlideToAccept from "../../components/SlideToAccept";
import TextField from "../../components/TextField";
import { toast } from "../../components/Toast";

// Variant — consent sheet. The phone-number screen's "Get started" opens a
// bottom sheet with the onboarding consents. Instead of an "I accept"
// button, a slide-to-accept scrolls the consent text as it moves, so the
// whole text passes by before the thumb reaches the end and accepts.

// Slider steps across the text. Position 0 is the top, STEPS the end of the
// track (accept); positions in between scroll the text proportionally.
const STEPS = 10;

function Term({ children }) {
  // Placeholder links: the real documents aren't wired up in the prototype.
  return (
    <span className="text-content-brand underline decoration-from-font underline-offset-2">
      {children}
    </span>
  );
}

const consents = [
  {
    id: "data-sharing",
    text: (
      <>
        By proceeding, I consent to the privacy policy and the{" "}
        <Term>LazyPay terms and conditions</Term> and <Term>user consents</Term>
        . I also authorize Lazypay Private Limited (LPL), to share my personal
        data (including sensitive personal data) with PayU Finance India Private
        Limited for purposes of processing loan applications and in accordance
        with PayU Finance’s privacy policy and <Term>user consent</Term>. I also
        hereby consent to PayU Finance India Pvt. Ltd. to receive my credit
        information from credit bureaus and agree to the CIBIL T&amp;C.
      </>
    ),
  },
  {
    id: "income-pep",
    text: (
      <>
        I hereby declare to PayU Finance India Private Limited that my annual
        household income exceeds INR 3,00,000 (including income of myself, my
        spouse, and unmarried children). I further confirm that I am not a
        politically exposed person (PEP) as defined under applicable laws and
        RBI guidelines. I understand that a PEP includes individuals entrusted
        with prominent public functions in a foreign country, such as heads of
        State/Government, senior politicians, judicial or military officers,
        senior executives of state-owned corporations, and key political party
        officials.
      </>
    ),
  },
];

function ConsentSheet({ open, onOpenChange, onAccepted }) {
  const viewportRef = useRef(null);
  const [position, setPosition] = useState(0);
  const [accepted, setAccepted] = useState(false);

  // Start fresh each time the sheet opens.
  useEffect(() => {
    if (open) {
      setPosition(0);
      setAccepted(false);
    }
  }, [open]);

  // The slider drives the scroll: each step moves the text a share of the
  // way down, reaching the bottom one step before the accept position.
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const max = vp.scrollHeight - vp.clientHeight;
    vp.scrollTo({
      top: (Math.min(position, STEPS - 1) / (STEPS - 1)) * max,
      behavior: "smooth",
    });
  }, [position]);

  const accept = () => {
    setAccepted(true);
    setTimeout(() => {
      onOpenChange(false);
      onAccepted();
    }, 600);
  };

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      title="Your consents"
      titleHidden
    >
      <div className="-m-5 flex flex-col">
        <ScrollArea.Root className="group/scroll relative">
          <ScrollArea.Viewport
            ref={viewportRef}
            className="max-h-[min(440px,55dvh)] overscroll-contain outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-selected"
          >
            <ul className="flex flex-col gap-6 px-4 pt-6 pb-6">
              {consents.map((c) => (
                <li key={c.id} className="flex items-start gap-1">
                  <IconCheck
                    size={20}
                    stroke={2}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-content-postive"
                  />
                  <p className="text-xs/5 text-content-secondary">{c.text}</p>
                </li>
              ))}
            </ul>
          </ScrollArea.Viewport>
          {/* Fades hint at more text above and below. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-linear-to-b from-background-primary opacity-0 transition-opacity group-data-overflow-y-start/scroll:opacity-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-background-primary opacity-0 transition-opacity group-data-overflow-y-end/scroll:opacity-100"
          />
          <ScrollArea.Scrollbar className="m-1 flex w-1 justify-center rounded-full opacity-0 transition-opacity data-hovering:opacity-100 data-scrolling:opacity-100">
            <ScrollArea.Thumb className="w-full rounded-full bg-content-tertiary" />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>

        <div className="border-t border-border-primary p-4 pb-[max(1rem,var(--safe-bottom))]">
          <SlideToAccept
            steps={STEPS}
            value={accepted ? STEPS : position}
            onValueChange={setPosition}
            accepted={accepted}
            onAccept={accept}
            label="Slide to accept"
            acceptedLabel="Accepted"
            getStepLabel={(p) =>
              `${Math.round((p / (STEPS - 1)) * 100)}% of the consents read`
            }
            ariaLabel="Slide through the consents to accept them"
          />
        </div>
      </div>
    </BottomSheet>
  );
}

export default function OnboardingConsentSheet() {
  const whatsappId = useId();
  const [mobile, setMobile] = useState("");
  const [whatsapp, setWhatsapp] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);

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

      <div className="mt-auto flex flex-col gap-3 p-4 pb-[max(1rem,var(--safe-bottom))]">
        <Button disabled={!isValid} onClick={() => setSheetOpen(true)}>
          Get started
        </Button>
      </div>

      <ConsentSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onAccepted={() =>
          toast.add({
            title: "Consents accepted",
            data: { icon: IconCircleCheckFilled },
          })
        }
      />
    </div>
  );
}
