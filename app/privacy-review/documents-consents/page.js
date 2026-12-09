"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Button as BaseButton } from "@base-ui/react/button";
import { IconRefresh } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Button from "../../components/Button";
import NavBar from "../../components/NavBar";
import { ConsentCard, consentDocuments } from "../ConsentCards";

// Variant: T&C + Privacy Policy. Same checklist as
// /privacy-review/documents-otp-no-order, but the first card is the Terms &
// Conditions and the second the Privacy Policy. Each card shows its
// document a section at a time and a slide-to-accept walks through them.
// The Privacy Policy unlocks once the T&C is accepted.

const [TERMS, PRIVACY] = consentDocuments;

const initialProgress = {
  [TERMS.id]: { position: 0, page: 0, accepted: false },
  [PRIVACY.id]: { position: 0, page: 0, accepted: false },
};

export default function Page() {
  const router = useRouter();
  const [open, setOpen] = useState([TERMS.id]);
  const [progress, setProgress] = useState(initialProgress);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const termsDone = progress[TERMS.id].accepted;
  const doneCount = consentDocuments.filter(
    (d) => progress[d.id].accepted,
  ).length;
  const allDone = doneCount === consentDocuments.length;

  const update = (id, patch) =>
    setProgress((p) => ({ ...p, [id]: { ...p[id], ...patch } }));

  const accept = (id) => {
    update(id, { accepted: true });
    // T&C accepted: open the Privacy Policy. Both done: collapse.
    const next = id === TERMS.id && !progress[PRIVACY.id].accepted;
    timers.current.push(
      setTimeout(() => setOpen(next ? [PRIVACY.id] : []), 600),
    );
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setProgress(initialProgress);
    setOpen([TERMS.id]);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background-secondary">
      <NavBar
        title="Review and confirm"
        backHref="/onboarding"
        background="bg-background-secondary"
        action={
          doneCount > 0 && (
            <BaseButton
              aria-label="Reset consents"
              onClick={reset}
              className="-m-2 inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-content-primary outline-none transition-colors hover:bg-background-pressed-secondary-button focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
            >
              <IconRefresh size={22} stroke={2} aria-hidden="true" />
            </BaseButton>
          )
        }
      />

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pt-4 pb-4">
        <Accordion.Root
          value={open}
          onValueChange={setOpen}
          multiple={false}
          className="flex flex-col gap-3"
        >
          <ConsentCard
            doc={TERMS}
            state={progress[TERMS.id]}
            locked={false}
            onChange={(patch) => update(TERMS.id, patch)}
            onAccept={() => accept(TERMS.id)}
          />
          <ConsentCard
            doc={PRIVACY}
            state={progress[PRIVACY.id]}
            locked={!termsDone}
            lockedHint="Accept the T&C first"
            onChange={(patch) => update(PRIVACY.id, patch)}
            onAccept={() => accept(PRIVACY.id)}
          />
        </Accordion.Root>
      </div>

      <div className="flex flex-col gap-3 border-t border-border-primary bg-background-primary px-4 pt-3 pb-[max(1rem,var(--safe-bottom))]">
        <p className="text-center text-xss/4 text-content-secondary">
          {allDone
            ? "All done"
            : `Accept the T&C and Privacy Policy · ${doneCount} of 2 done`}
        </p>
        <Button
          disabled={!allDone}
          onClick={() => router.push("/onboarding/otp")}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
