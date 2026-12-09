"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Button as BaseButton } from "@base-ui/react/button";
import { Collapsible } from "@base-ui/react/collapsible";
import {
  IconChecklist,
  IconChevronDown,
  IconRefresh,
  IconReportAnalytics,
  IconShieldLock,
  IconUserCheck,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Button from "../../components/Button";
import Checkbox from "../../components/Checkbox";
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
import { CardIcon, ConsentCard, StatusBadge } from "../ConsentCards";

// Variant: three PayU Finance documents. Same checklist as
// /privacy-review/documents-consents, with three cards in order: the PayU
// Finance Privacy Policy, the user consents, and the CIBIL & Experian terms,
// then one card with the PayU Payments consent and the household income
// declaration, each with its own checkbox; "Accept and continue" there moves
// on, so there is no bottom Continue button. Each card
// unlocks once the one before it is accepted.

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

// Two short statements accepted together in one card: each has its own
// checkbox (so each is recorded on its own), a plain-language line, and
// the full legal text behind "Read full".
const declarations = [
  {
    id: "payu-payments",
    summary:
      "PayU Finance can use my data from PayU Payments and PayU India Innovations to assess my credit.",
    text: 'I authorize and grant my consent to PayU Finance India Private Limited ("PayU Finance"), to collect and process my data/ information (including derivatives / insights generated therefrom) from PayU Finance\'s affiliates, group companies, service providers or business partners (including PayU Payments Private Limited and PayU India Innovations Private Limited); for the purposes of evaluating my credit worthiness, extending loan facilities and/or such other purpose required under law.',
  },
  {
    id: "household-income",
    summary:
      "My household income is above ₹3 lakh and I’m not a politically exposed person.",
    text: "I hereby declare to PayU Finance India Private Limited that my annual household income exceeds INR 3,00,000 (including income of myself, my spouse, and unmarried children). I further confirm that I am not a politically exposed person (PEP) as defined under applicable laws and RBI guidelines. I understand that a PEP includes individuals entrusted with prominent public functions in a foreign country, such as heads of State/Government, senior politicians, judicial or military officers, senior executives of state-owned corporations, and key political party officials.",
  },
];

const noTicks = Object.fromEntries(declarations.map((d) => [d.id, false]));

/** One statement: checkbox, summary, and the full text behind "Read full". */
function DeclarationRow({ item, checked, disabled, onCheckedChange }) {
  const boxId = `${item.id}-box`;
  return (
    <Collapsible.Root className="flex flex-col gap-2 rounded-xl border border-border-primary p-3">
      <div className="flex items-start gap-2">
        <Checkbox
          id={boxId}
          checked={checked}
          disabled={disabled}
          onCheckedChange={onCheckedChange}
          className="-m-0.5"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <label
            htmlFor={boxId}
            className={`text-xs/5 font-semibold text-content-primary ${
              disabled ? "cursor-default" : "cursor-pointer"
            }`}
          >
            {item.summary}
          </label>
          <Collapsible.Trigger className="group flex cursor-pointer items-center gap-0.5 self-start rounded text-xss/4 font-semibold text-content-brand outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected">
            <span className="group-data-panel-open:hidden">Read full</span>
            <span className="hidden group-data-panel-open:inline">
              Hide full text
            </span>
            <IconChevronDown
              size={14}
              stroke={2.5}
              aria-hidden="true"
              className="transition-transform duration-200 group-data-panel-open:rotate-180"
            />
          </Collapsible.Trigger>
        </div>
      </div>
      <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0">
        <p className="rounded-lg bg-background-secondary p-3 text-xss/4 text-content-secondary">
          {item.text}
        </p>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

/** Both declarations in one card, the last step. Opens once unlocked;
 * "Accept and continue" needs every box ticked and moves to the next screen,
 * so the page has no separate Continue button. */
function DeclarationsCard({ locked, ticks, onTick, onContinue }) {
  const accepted = declarations.every((d) => ticks[d.id]);
  const [open, setOpen] = useState(!locked);

  // Open as it unlocks, close if it's locked again (on reset). It stays
  // open once both are ticked, so a box can still be unticked.
  const status = locked ? "locked" : "open";
  const [prevStatus, setPrevStatus] = useState(status);
  if (status !== prevStatus) {
    setPrevStatus(status);
    setOpen(status === "open");
  }

  return (
    <Collapsible.Root
      open={open}
      onOpenChange={setOpen}
      disabled={locked}
      render={(props) => (
        <section {...props} aria-labelledby="declarations-title" />
      )}
      className="overflow-hidden rounded-2xl border border-border-primary bg-background-primary"
    >
      <Collapsible.Trigger className="group flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-selected data-disabled:cursor-not-allowed">
        <CardIcon done={accepted} locked={locked} icon={IconChecklist} />
        <span className="flex min-w-0 flex-1 flex-col">
          <span
            id="declarations-title"
            className={`text-sm/6 font-bold ${
              locked ? "text-content-tertiary" : "text-content-primary"
            }`}
          >
            Your declarations
          </span>
          <span className="text-xss/4 text-content-secondary">
            {locked
              ? "Accept the CIBIL & Experian T&C first"
              : `${declarations.length} confirmations`}
          </span>
        </span>
        {!locked && <StatusBadge done={accepted} />}
        <IconChevronDown
          size={20}
          stroke={2}
          aria-hidden="true"
          className="shrink-0 text-content-secondary transition-transform duration-200 group-data-disabled:opacity-40 group-data-panel-open:rotate-180"
        />
      </Collapsible.Trigger>

      <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0">
        <div className="flex flex-col gap-3 px-4 pb-4">
          {declarations.map((item) => (
            <DeclarationRow
              key={item.id}
              item={item}
              checked={ticks[item.id]}
              onCheckedChange={(v) => onTick(item.id, v)}
            />
          ))}
          <Button disabled={!accepted} onClick={onContinue} className="mt-1">
            Accept and continue
          </Button>
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

const initialProgress = Object.fromEntries(
  documents.map((d) => [d.id, { position: 0, page: 0, accepted: false }]),
);

export default function Page() {
  const router = useRouter();
  const [open, setOpen] = useState([documents[0].id]);
  const [progress, setProgress] = useState(initialProgress);
  const [ticks, setTicks] = useState(noTicks);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const docsDone = documents.every((d) => progress[d.id].accepted);
  const declared = docsDone && declarations.every((d) => ticks[d.id]);
  const doneCount =
    documents.filter((d) => progress[d.id].accepted).length + Number(declared);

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
    setTicks(noTicks);
    setOpen([documents[0].id]);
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

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pt-4 pb-[max(1rem,var(--safe-bottom))]">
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
              />
            ))}
          </Accordion.Root>
          <DeclarationsCard
            locked={!docsDone}
            ticks={ticks}
            onTick={(id, v) => setTicks((t) => ({ ...t, [id]: v }))}
            onContinue={() => router.push("/onboarding/otp")}
          />
        </div>
      </div>
    </div>
  );
}
