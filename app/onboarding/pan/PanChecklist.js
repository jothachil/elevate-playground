"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Button as BaseButton } from "@base-ui/react/button";
import {
  IconChevronDown,
  IconHelpCircle,
  IconId,
  IconReportAnalytics,
  IconShieldLock,
  IconUserCheck,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BottomSheet from "../../components/BottomSheet";
import Button from "../../components/Button";
import NavBar from "../../components/NavBar";
import TextField from "../../components/TextField";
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
import {
  CardIcon,
  ConsentCard,
  StatusBadge,
} from "../../privacy-review/ConsentCards";
import {
  ConsentsSheet,
  DeclarationsSheet,
  noConsentTicks,
  noTicks,
} from "../../privacy-review/Declarations";
import NavProgress from "../../privacy-review/NavProgress";

// LP — PAN and consents as one checklist, like
// /privacy-review/documents-kfs-otp. First a collapsible card to fill in the
// PAN (field from Figma 3058:17801), then the PayU Finance Privacy Policy,
// the user consents and the CIBIL & Experian terms as slide-to-accept cards.
// Each card unlocks once the one before it is done; progress shows as n/4 in
// the nav bar. Continue opens a sheet with the optional declarations.
// Shared by /onboarding/pan and /onboarding/pan-sheet (`consentsInSheet`).

const PAN_PATTERN = /^[A-Z]{5}\d{4}[A-Z]$/;

// Dummy PAN prefilled in the field (same as the Meesho KYC card), so the
// card only needs a Confirm. Made up; not a real PAN.
const DUMMY_PAN = "ABCPS1234K";

const allDocuments = [
  {
    id: "payu-privacy",
    name: "Privacy Policy",
    title: "Privacy Policy",
    subtitle: "How PayU Finance uses your data",
    previewTitle: payuPrivacyTitle,
    sections: payuPrivacySections,
    icon: IconShieldLock,
    href: payuPrivacyUrl,
    lockedHint: "Fill in your PAN first",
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
  {
    id: "bureau-terms",
    name: "bureau terms",
    title: "CIBIL & Experian T&C",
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

const triggerClass =
  "group flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-selected data-disabled:cursor-not-allowed";

const panelClass =
  "h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0";

/** First card: the PAN field, confirmed with a button. Once confirmed the
 * subtitle shows the PAN; re-opening it lets you edit and confirm again. */
function PanCard({ pan, onPanChange, saved, onSave, onHelp }) {
  const isValid = PAN_PATTERN.test(pan);
  const error = pan.length === 10 && !isValid ? "Enter a valid PAN" : "";

  return (
    <Accordion.Item
      value="pan"
      className="overflow-hidden rounded-2xl border border-border-primary bg-background-primary"
    >
      <Accordion.Header render={(props) => <h2 {...props} />}>
        <Accordion.Trigger className={triggerClass}>
          <CardIcon done={Boolean(saved)} icon={IconId} />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm/6 font-bold text-content-primary">
              Fill in your PAN
            </span>
            <span className="text-xss/4 text-content-secondary tabular-nums">
              {saved || "We’ll use this for your KYC"}
            </span>
          </span>
          {saved ? (
            <StatusBadge done />
          ) : (
            <span className="shrink-0 rounded-full bg-background-secondary px-2.5 py-1 text-xss/4 font-semibold text-content-secondary">
              To fill
            </span>
          )}
          <IconChevronDown
            size={20}
            stroke={2}
            aria-hidden="true"
            className="shrink-0 text-content-secondary transition-transform duration-200 group-data-panel-open:rotate-180"
          />
        </Accordion.Trigger>
      </Accordion.Header>

      <Accordion.Panel className={panelClass}>
        <div className="flex flex-col gap-4 px-4 pt-1 pb-4">
          <TextField
            label="PAN"
            value={pan}
            onChange={(next) =>
              onPanChange(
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
                onClick={onHelp}
                className="-m-2 inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-content-primary outline-none focus-visible:outline-2 focus-visible:outline-border-selected"
              >
                <IconHelpCircle size={24} stroke={2} aria-hidden="true" />
              </BaseButton>
            }
          />
          <Button disabled={!isValid || pan === saved} onClick={onSave}>
            {saved ? "Update PAN" : "Confirm PAN"}
          </Button>
        </div>
      </Accordion.Panel>
    </Accordion.Item>
  );
}

/** The PAN checklist. With `consentsInSheet`, only the Privacy Policy stays
 * a slider card; the user consents and the CIBIL & Experian terms move into
 * the bottom sheet as checkboxes, with the optional declarations, and the
 * sheet opens by itself once the PAN and the Privacy Policy are done (there
 * is no bottom Continue). */
export default function PanChecklist({ consentsInSheet = false }) {
  const documents = consentsInSheet
    ? allDocuments.filter((d) => d.id === "payu-privacy")
    : allDocuments;
  const initialProgress = progressFor(documents);
  const noSheetTicks = consentsInSheet ? noConsentTicks : noTicks;
  const router = useRouter();
  const [open, setOpen] = useState(["pan"]);
  const [pan, setPan] = useState(DUMMY_PAN);
  const [savedPan, setSavedPan] = useState("");
  const [progress, setProgress] = useState(initialProgress);
  const [helpOpen, setHelpOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [declared, setDeclared] = useState(noSheetTicks);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const panDone = Boolean(savedPan);
  const total = documents.length + 1;
  const doneCount =
    Number(panDone) + documents.filter((d) => progress[d.id].accepted).length;
  const allDone = doneCount === total;

  const later = (fn) => timers.current.push(setTimeout(fn, 600));

  // The next card still to do after `id`, or none.
  const nextAfter = (id) => {
    const order = ["pan", ...documents.map((d) => d.id)];
    return order
      .slice(order.indexOf(id) + 1)
      .find((d) => (d === "pan" ? !panDone : !progress[d].accepted));
  };

  // Whether finishing `id` completes every step (the others are done).
  const finishesAll = (id) =>
    (id === "pan" || panDone) &&
    documents.every((d) => d.id === id || progress[d.id].accepted);

  // With the consents in the sheet there is no bottom Continue: the sheet
  // opens by itself once the last step is done.
  const afterStep = (id) => {
    const next = nextAfter(id);
    later(() => setOpen(next ? [next] : []));
    if (consentsInSheet && finishesAll(id)) {
      timers.current.push(setTimeout(() => setSheetOpen(true), 900));
    }
  };

  const savePan = () => {
    setSavedPan(pan);
    afterStep("pan");
  };

  const update = (id, patch) =>
    setProgress((p) => ({ ...p, [id]: { ...p[id], ...patch } }));

  const accept = (id) => {
    update(id, { accepted: true });
    afterStep(id);
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPan(DUMMY_PAN);
    setSavedPan("");
    setProgress(initialProgress);
    setDeclared(noSheetTicks);
    setOpen(["pan"]);
  };

  const Sheet = consentsInSheet ? ConsentsSheet : DeclarationsSheet;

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
        className={`flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pt-4 ${
          consentsInSheet ? "pb-[max(1rem,var(--safe-bottom))]" : "pb-4"
        }`}
      >
        <Accordion.Root
          value={open}
          onValueChange={setOpen}
          multiple={false}
          className="flex flex-col gap-3"
        >
          <PanCard
            pan={pan}
            onPanChange={setPan}
            saved={savedPan}
            onSave={savePan}
            onHelp={() => setHelpOpen(true)}
          />
          {documents.map((doc, i) => (
            <ConsentCard
              key={doc.id}
              doc={doc}
              state={progress[doc.id]}
              locked={
                i === 0 ? !panDone : !progress[documents[i - 1].id].accepted
              }
              lockedHint={doc.lockedHint}
              onChange={(patch) => update(doc.id, patch)}
              onAccept={() => accept(doc.id)}
            />
          ))}
        </Accordion.Root>
      </div>

      {!consentsInSheet && (
        <div className="border-t border-border-primary bg-background-primary px-4 pt-3 pb-[max(1rem,var(--safe-bottom))]">
          <Button disabled={!allDone} onClick={() => setSheetOpen(true)}>
            Continue
          </Button>
        </div>
      )}

      <Sheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        ticks={declared}
        onTicksChange={setDeclared}
        onContinue={() => router.push("/privacy-review/documents")}
      />

      <BottomSheet
        open={helpOpen}
        onOpenChange={setHelpOpen}
        title="What’s a PAN?"
      >
        <div className="flex flex-col gap-5 pb-[var(--safe-bottom)]">
          <div className="flex flex-col gap-3 text-[14px] leading-5 text-content-secondary">
            <p>
              Your Permanent Account Number is the 10-character ID printed on
              your PAN card, like ABCDE1234F.
            </p>
            <p>
              We use it to verify your identity and check your credit history.
            </p>
          </div>
          <Button onClick={() => setHelpOpen(false)}>Ok, got it</Button>
        </div>
      </BottomSheet>
    </div>
  );
}
