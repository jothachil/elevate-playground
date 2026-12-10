"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Button as BaseButton } from "@base-ui/react/button";
import {
  IconRefresh,
  IconShieldLock,
  IconUserCheck,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Button from "../../components/Button";
import NavBar from "../../components/NavBar";
import {
  payuPrivacySections,
  payuPrivacyTitle,
  payuPrivacyUrl,
  userConsentsSections,
  userConsentsTitle,
  userConsentsUrl,
} from "../../content/payuFinance";
import { ConsentCard } from "../ConsentCards";

// LP — after the PAN form: two sliders, like /privacy-review/documents. The
// PayU Finance Privacy Policy, then the user consents, which unlock once the
// policy is accepted.

const documents = [
  {
    id: "payu-privacy",
    name: "Privacy Policy",
    title: "Privacy Policy",
    subtitle: "How PayU Finance uses your data",
    previewTitle: payuPrivacyTitle,
    sections: payuPrivacySections,
    icon: IconShieldLock,
    href: payuPrivacyUrl,
    lockedHint: null,
  },
  {
    id: "user-consents",
    name: "consents",
    title: "User consents",
    subtitle: "How your data is used for the loan",
    previewTitle: userConsentsTitle,
    sections: userConsentsSections,
    icon: IconUserCheck,
    href: userConsentsUrl,
    lockedHint: "Accept the Privacy Policy first",
  },
];

const initialProgress = Object.fromEntries(
  documents.map((d) => [d.id, { position: 0, page: 0, accepted: false }]),
);

export default function Page() {
  const router = useRouter();
  const [open, setOpen] = useState([documents[0].id]);
  const [progress, setProgress] = useState(initialProgress);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const doneCount = documents.filter((d) => progress[d.id].accepted).length;
  const allDone = doneCount === documents.length;

  const update = (id, patch) =>
    setProgress((p) => ({ ...p, [id]: { ...p[id], ...patch } }));

  // Accepting a card opens the next one still to accept; the last collapses.
  const accept = (i) => {
    update(documents[i].id, { accepted: true });
    const next = documents.slice(i + 1).find((d) => !progress[d.id].accepted);
    timers.current.push(setTimeout(() => setOpen(next ? [next.id] : []), 600));
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setProgress(initialProgress);
    setOpen([documents[0].id]);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background-secondary">
      <NavBar
        title="Review and confirm"
        backHref="/onboarding/pan"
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
          {documents.map((doc, i) => (
            <ConsentCard
              key={doc.id}
              doc={doc}
              state={progress[doc.id]}
              locked={i > 0 && !progress[documents[i - 1].id].accepted}
              lockedHint={doc.lockedHint}
              onChange={(patch) => update(doc.id, patch)}
              onAccept={() => accept(i)}
            />
          ))}
        </Accordion.Root>
      </div>

      <div className="flex flex-col gap-3 border-t border-border-primary bg-background-primary px-4 pt-3 pb-[max(1rem,var(--safe-bottom))]">
        <p className="text-center text-xss/4 text-content-secondary">
          {allDone
            ? "All done"
            : `Accept the Privacy Policy and user consents · ${doneCount} of ${documents.length} done`}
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
