"use client";

import { Accordion } from "@base-ui/react/accordion";
import {
  IconReportAnalytics,
  IconShieldLock,
  IconUserCheck,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Button from "../../components/Button";
import NavBar from "../../components/NavBar";
import {
  bureauTermsSections,
  bureauTermsTitle,
  bureauTermsUrl,
  payuPrivacySections,
  payuPrivacyTitle,
  payuPrivacyUrl,
  userConsentsSections,
  userConsentsTitle,
  userConsentsUrl,
} from "../../content/payuFinance";
import { ConsentCard } from "../ConsentCards";
import {
  ConsentsSheet,
  DataConsentSheet,
  DeclarationsSheet,
  noConsentTicks,
  noTicks,
} from "../Declarations";
import NavProgress from "../NavProgress";

// Shared by /privacy-review/documents-payu (slider) and
// /privacy-review/documents-payu-checkbox (`acceptWith="checkbox"`) and
// /privacy-review/documents-payu-sheet (`consentsInSheet`, v2).
// Three PayU Finance documents. Same checklist as
// /privacy-review/documents, with three cards in order: the PayU
// Finance Privacy Policy, the user consents, and the CIBIL & Experian terms,
// each unlocking once the one before it is accepted. "Accept and continue"
// is enabled once every card is accepted, and opens a bottom sheet with the
// optional declarations before moving on.

const allDocuments = [
  {
    id: "payu-privacy",
    name: "Privacy Policy",
    title: "Privacy Policy",
    consentLabel: "I accept the PayU Finance Privacy Policy",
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
    consentLabel: "I give the user consents",
    subtitle: "How your data is used for the loan",
    previewTitle: userConsentsTitle,
    sections: userConsentsSections,
    icon: IconUserCheck,
    href: userConsentsUrl,
    lockedHint: "Accept the Privacy Policy first",
  },
  {
    id: "bureau-terms",
    name: "bureau terms",
    title: "CIBIL & Experian T&C",
    consentLabel: "I accept the CIBIL & Experian T&C",
    subtitle: "Fetching your credit report",
    previewTitle: bureauTermsTitle,
    sections: bureauTermsSections,
    icon: IconReportAnalytics,
    href: bureauTermsUrl,
    lockedHint: "Accept the user consents first",
  },
];

const progressFor = (documents) =>
  Object.fromEntries(
    documents.map((d) => [d.id, { position: 0, page: 0, accepted: false }]),
  );

/** With `consentsInSheet` (v2), only the Privacy Policy stays a card; the
 * user consents and the CIBIL & Experian terms move into the bottom sheet
 * as required checkboxes, with the optional declarations. The sheet opens
 * by itself once the Privacy Policy is accepted, so there is no bottom
 * button.
 * With `dataConsentRequired` (v3), all three stay cards, and the sheet's PayU
 * data consent must be ticked to continue. */
export default function PayuReview({
  acceptWith = "slider",
  consentsInSheet = false,
  dataConsentRequired = false,
}) {
  const documents = consentsInSheet
    ? allDocuments.filter((d) => d.id === "payu-privacy")
    : allDocuments;
  const initialProgress = progressFor(documents);
  const noSheetTicks = consentsInSheet ? noConsentTicks : noTicks;
  const router = useRouter();
  const [open, setOpen] = useState([documents[0].id]);
  const [progress, setProgress] = useState(initialProgress);
  const [ticks, setTicks] = useState(noSheetTicks);
  const [sheetOpen, setSheetOpen] = useState(false);
  const timers = useRef([]);
  const scrollRef = useRef(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const docsDone = documents.every((d) => progress[d.id].accepted);
  const total = documents.length;
  const doneCount = documents.filter((d) => progress[d.id].accepted).length;

  const update = (id, patch) =>
    setProgress((p) => ({ ...p, [id]: { ...p[id], ...patch } }));

  const scrollToCard = (id) => {
    const el = scrollRef.current;
    const card = el?.querySelector(`[data-consent="${id}"]`);
    if (!card) return;
    const top =
      card.getBoundingClientRect().top -
      el.getBoundingClientRect().top +
      el.scrollTop -
      16;
    el.scrollTo({ top, behavior: "smooth" });
  };

  // Accepting a card opens the next one still to accept; the last collapses.
  const accept = (i) => {
    update(documents[i].id, { accepted: true });
    const next = documents.slice(i + 1).find((d) => !progress[d.id].accepted);
    timers.current.push(setTimeout(() => setOpen(next ? [next.id] : []), 600));
    // Checkbox version: once the next card has opened, scroll it to the top.
    if (acceptWith === "checkbox" && next) {
      timers.current.push(setTimeout(() => scrollToCard(next.id), 850));
    }
    // v2: accepting the last card opens the consents sheet.
    const othersDone = documents.every(
      (d, j) => j === i || progress[d.id].accepted,
    );
    if (consentsInSheet && othersDone) {
      timers.current.push(setTimeout(() => setSheetOpen(true), 900));
    }
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setProgress(initialProgress);
    setTicks(noSheetTicks);
    setOpen([documents[0].id]);
  };

  let Sheet = DeclarationsSheet;
  if (consentsInSheet) Sheet = ConsentsSheet;
  else if (dataConsentRequired) Sheet = DataConsentSheet;

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background-secondary">
      <NavBar
        title="Review and confirm"
        backHref="/onboarding"
        background="bg-background-secondary"
        progress={{ value: doneCount, max: total }}
        action={<NavProgress done={doneCount} total={total} onReset={reset} />}
      />

      <div
        ref={scrollRef}
        className={`flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pt-4 ${
          consentsInSheet ? "pb-[max(1rem,var(--safe-bottom))]" : "pb-4"
        }`}
      >
        <div className="flex flex-col gap-3">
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
                acceptWith={acceptWith}
              />
            ))}
          </Accordion.Root>
        </div>
      </div>

      {!consentsInSheet && (
        <div className="border-t border-border-primary bg-background-primary px-4 pt-3 pb-[max(1rem,var(--safe-bottom))]">
          <Button disabled={!docsDone} onClick={() => setSheetOpen(true)}>
            Accept and continue
          </Button>
        </div>
      )}

      <Sheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        ticks={ticks}
        onTicksChange={setTicks}
        onContinue={() => router.push("/onboarding/otp")}
      />
    </div>
  );
}
