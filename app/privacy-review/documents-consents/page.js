"use client";

import { Accordion } from "@base-ui/react/accordion";
import { IconSpeakerphone } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Button from "../../components/Button";
import NavBar from "../../components/NavBar";
import {
  marketingConsentsSections,
  marketingConsentsTitle,
  marketingConsentsUrl,
} from "../../content/marketingConsents";
import { ConsentCard, consentDocuments } from "../ConsentCards";
import NavProgress from "../NavProgress";

// Variant: T&C + marketing consents. Same checklist as
// /privacy-review/documents-otp (without the order card), but the first card is the Terms &
// Conditions and the second the marketing consents. Each card shows its
// document a section at a time and a slide-to-accept walks through them.
// The marketing consents unlock once the T&C is accepted.

const [TERMS] = consentDocuments;

const MARKETING = {
  id: "marketing",
  name: "marketing consents",
  title: "Marketing consents",
  subtitle: "Offers and updates from LazyPay",
  previewTitle: marketingConsentsTitle,
  sections: marketingConsentsSections,
  icon: IconSpeakerphone,
  href: marketingConsentsUrl,
};

const cards = [TERMS, MARKETING];

const initialProgress = {
  [TERMS.id]: { position: 0, page: 0, accepted: false },
  [MARKETING.id]: { position: 0, page: 0, accepted: false },
};

export default function Page() {
  const router = useRouter();
  const [open, setOpen] = useState([TERMS.id]);
  const [progress, setProgress] = useState(initialProgress);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const termsDone = progress[TERMS.id].accepted;
  const doneCount = cards.filter((d) => progress[d.id].accepted).length;
  const allDone = doneCount === cards.length;

  const update = (id, patch) =>
    setProgress((p) => ({ ...p, [id]: { ...p[id], ...patch } }));

  const accept = (id) => {
    update(id, { accepted: true });
    // T&C accepted: open the marketing consents. Both done: collapse.
    const next = id === TERMS.id && !progress[MARKETING.id].accepted;
    timers.current.push(
      setTimeout(() => setOpen(next ? [MARKETING.id] : []), 600),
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
        progress={{ value: doneCount, max: cards.length }}
        action={
          <NavProgress done={doneCount} total={cards.length} onReset={reset} />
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
            doc={MARKETING}
            state={progress[MARKETING.id]}
            locked={!termsDone}
            lockedHint="Accept the T&C first"
            onChange={(patch) => update(MARKETING.id, patch)}
            onAccept={() => accept(MARKETING.id)}
          />
        </Accordion.Root>
      </div>

      <div className="flex flex-col gap-3 border-t border-border-primary bg-background-primary px-4 pt-3 pb-[max(1rem,var(--safe-bottom))]">
        <p className="text-center text-xss/4 text-content-secondary">
          {allDone
            ? "All done"
            : `Accept the T&C and marketing consents · ${doneCount} of 2 done`}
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
