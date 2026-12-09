"use client";

import { Accordion } from "@base-ui/react/accordion";
import { IconCircleCheckFilled } from "@tabler/icons-react";
import Image from "next/image";
import { useId, useState } from "react";
import Button from "../../components/Button";
import Checkbox from "../../components/Checkbox";
import TextField from "../../components/TextField";
import { toast } from "../../components/Toast";
import {
  ConsentCard,
  consentDocuments,
} from "../../privacy-review/ConsentCards";

// Variant: two sliders in collapsible cards. Under the phone number, the
// T&C and the Privacy Policy each get a card. Opening one shows the
// document a section at a time inside the card, and its slide-to-accept
// walks through the sections; releasing at the end accepts it, collapses
// the card and opens the next. "Get started" turns on once the number is
// valid and both have been accepted.

const isValidMobile = (m) => /^[6-9]\d{9}$/.test(m);

export default function OnboardingTwoSliders() {
  const whatsappId = useId();
  const [mobile, setMobile] = useState("");
  const [whatsapp, setWhatsapp] = useState(true);
  const [open, setOpen] = useState([]);
  // Slider position and acceptance, per document id.
  const [progress, setProgress] = useState({
    terms: { position: 0, page: 0, accepted: false },
    privacy: { position: 0, page: 0, accepted: false },
  });

  const isValid = isValidMobile(mobile);
  const error =
    mobile.length === 10 && !isValid ? "Enter a valid mobile number" : "";
  const doneCount = consentDocuments.filter(
    (d) => progress[d.id].accepted,
  ).length;
  const ready = isValid && doneCount === consentDocuments.length;

  const changeMobile = (next) => {
    const digits = next.replace(/\D/g, "").slice(0, 10);
    setMobile(digits);
    // Open the first unaccepted card as soon as the number is valid.
    if (isValidMobile(digits) && !isValid && open.length === 0) {
      const first = consentDocuments.find((d) => !progress[d.id].accepted);
      if (first) setOpen([first.id]);
    }
  };

  const update = (id, patch) =>
    setProgress((p) => ({ ...p, [id]: { ...p[id], ...patch } }));

  const accept = (id) => {
    update(id, { accepted: true });
    const next = consentDocuments.find(
      (d) => d.id !== id && !progress[d.id].accepted,
    );
    setTimeout(() => setOpen(next ? [next.id] : []), 500);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        {/* App bar: empty in this step, reserves the header height. */}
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
            onChange={changeMobile}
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

        <Accordion.Root
          value={open}
          onValueChange={setOpen}
          multiple={false}
          className="flex flex-col gap-3 px-4 pt-6 pb-4"
        >
          {consentDocuments.map((doc) => (
            <ConsentCard
              key={doc.id}
              doc={doc}
              state={progress[doc.id]}
              locked={!isValid}
              onChange={(patch) => update(doc.id, patch)}
              onAccept={() => accept(doc.id)}
            />
          ))}
        </Accordion.Root>
      </div>

      <div className="flex flex-col gap-3 border-t border-border-primary bg-background-primary px-4 pt-3 pb-[max(1rem,var(--safe-bottom))]">
        <p className="text-center text-xss/4 text-content-secondary">
          {ready
            ? "All done"
            : `Accept the T&C and Privacy Policy · ${doneCount} of 2 done`}
        </p>
        <Button
          disabled={!ready}
          onClick={() =>
            toast.add({
              title: "You’re all set",
              data: { icon: IconCircleCheckFilled },
            })
          }
        >
          Get started
        </Button>
      </div>
    </div>
  );
}
