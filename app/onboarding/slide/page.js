"use client";

import { IconCircleCheckFilled } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import Checkbox from "../../components/Checkbox";
import SlideToAccept from "../../components/SlideToAccept";
import TextField from "../../components/TextField";
import { toast } from "../../components/Toast";
import {
  privacyPolicySections,
  privacyPolicyTitle,
} from "../../content/privacyPolicy";
import { PolicyBody, PolicyScroll } from "../../privacy-review/shared";

// Variant — slide to get started. The phone-number screen's CTA is the
// slide-to-accept control. Sliding opens a preview window of the privacy
// policy above the slider; each step shows the next section, and releasing
// at the end accepts and closes it.
//
// Slider positions: 0 = form (no preview), 1 … total = sections,
// total + 1 = accept.

const total = privacyPolicySections.length;
const steps = total + 1;

export default function OnboardingSlide() {
  const whatsappId = useId();
  const [mobile, setMobile] = useState("");
  const [whatsapp, setWhatsapp] = useState(true);
  const [position, setPosition] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const direction = useRef(1);

  const isValid = /^[6-9]\d{9}$/.test(mobile);
  const error =
    mobile.length === 10 && !isValid ? "Enter a valid mobile number" : "";

  const previewOpen = isValid && position > 0 && !accepted;
  const atEnd = position >= steps;
  const page = Math.min(Math.max(position - 1, 0), total - 1);
  const section = privacyPolicySections[page];

  const move = (next) => {
    direction.current = next >= position ? 1 : -1;
    setPosition(next);
  };

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      {/* App bar — empty in this step, reserves the header height. */}
      <div className="h-14 shrink-0" />

      <header className="flex flex-col gap-2 px-4 py-2 text-center">
        <h1 className="text-[24px] leading-8 font-bold text-content-primary">
          India’s credit super app
        </h1>
        <p className="text-xs/5 text-content-secondary">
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
          disabled={accepted}
        />

        <div className="flex items-center gap-1.5">
          <Checkbox
            id={whatsappId}
            checked={whatsapp}
            onCheckedChange={setWhatsapp}
          />
          <label
            htmlFor={whatsappId}
            className="flex cursor-pointer items-center gap-0.5 text-xss/4 text-content-secondary"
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

      {/* Scrim — dims the form while the policy preview is open; a tap
          slides back to the start and closes it. */}
      <AnimatePresence>
        {previewOpen && (
          <motion.button
            type="button"
            aria-label="Close privacy policy preview"
            onClick={() => move(0)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-10 cursor-pointer bg-background-overlay"
          />
        )}
      </AnimatePresence>

      <div className="relative z-20 mt-auto flex flex-col gap-3 rounded-t-3xl bg-background-primary p-4 pb-[max(1rem,var(--safe-bottom))]">
        {/* Preview window — rises from the slider while sliding. */}
        <AnimatePresence>
          {previewOpen && (
            <motion.section
              aria-live="polite"
              aria-label={`${privacyPolicyTitle}, section ${page + 1} of ${total}`}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
              style={{ transformOrigin: "50% 100%" }}
              className="absolute inset-x-4 bottom-full mb-3 flex h-[min(40dvh,320px)] flex-col overflow-hidden rounded-2xl bg-background-primary shadow-md"
            >
              <div className="flex flex-col gap-2 border-b border-border-primary px-4 pt-3 pb-3">
                <p
                  className={`text-xss/4 font-semibold tabular-nums ${
                    atEnd ? "text-content-primary" : "text-content-brand"
                  }`}
                >
                  {atEnd
                    ? "All sections reviewed"
                    : `Privacy policy · Section ${page + 1} of ${total}`}
                </p>
                <div className="flex gap-1" aria-hidden="true">
                  {privacyPolicySections.map((s, i) => (
                    <span
                      key={s.id}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        atEnd
                          ? "bg-background-postive"
                          : i <= page
                            ? "bg-background-brand"
                            : "bg-border-primary"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <PolicyScroll key={section.id} className="flex-1">
                <motion.article
                  initial={{ opacity: 0, x: direction.current * 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="flex flex-col gap-3 px-4 pt-4 pb-6"
                >
                  <h2 className="text-sm/6 font-bold text-content-primary">
                    {section.title}
                  </h2>
                  <PolicyBody section={section} size="sm" />
                </motion.article>
              </PolicyScroll>
            </motion.section>
          )}
        </AnimatePresence>

        <p className="text-center text-xss/4 text-content-secondary">
          {accepted
            ? "You’ve accepted the Privacy Policy, T&C and Equifax Credit Information."
            : "Slide to review and accept our Privacy Policy, T&C and Equifax Credit Information."}
        </p>

        <SlideToAccept
          steps={steps}
          value={position}
          onValueChange={move}
          accepted={accepted}
          disabled={!isValid}
          onAccept={() => {
            setAccepted(true);
            toast.add({
              title: "You’re all set",
              data: { icon: IconCircleCheckFilled },
            });
          }}
          label={isValid ? "Slide to get started" : "Enter your mobile number"}
          endLabel="Release to accept"
          acceptedLabel="You’re all set"
          getStepLabel={(p) =>
            p === 0 ? "Start" : `Section ${Math.min(p, total)} of ${total}`
          }
          ariaLabel="Slide to review the privacy policy and get started"
        />
      </div>
    </div>
  );
}
