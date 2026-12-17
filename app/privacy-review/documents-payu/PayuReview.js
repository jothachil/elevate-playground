"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Collapsible } from "@base-ui/react/collapsible";
import {
  IconChevronDown,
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
import { ConsentCard } from "../ConsentCards";
import NavProgress from "../NavProgress";

// Shared by /privacy-review/documents-payu (slider) and
// /privacy-review/documents-payu-checkbox (`acceptWith="checkbox"`).
// Three PayU Finance documents. Same checklist as
// /privacy-review/documents, with three cards in order: the PayU
// Finance Privacy Policy, the user consents, and the CIBIL & Experian terms,
// then a fixed bottom container with the PayU Payments consent and the
// DND consent, each with its own checkbox, above "Accept and continue"
// (enabled once every card is accepted; the boxes are optional). Each card
// unlocks once the one before it is accepted.

const documents = [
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

// Two short statements shown above the bottom button: each has its own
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
    id: "dnd",
    summary:
      "PayU Finance can call, SMS, WhatsApp or email me about my loan, even if I’m on DND.",
    text: "I authorize PayU Finance India Private Limited, its affiliates, group companies and business partners (including PayU Payments Private Limited) to contact me by call, SMS, WhatsApp, email or other channels regarding my loan application, account servicing, repayments and related products and services. This consent overrides any registration of my mobile number on the National Do Not Call (NDNC) / Do Not Disturb (DND) registry under the TRAI regulations. I understand that I may withdraw this consent at any time by writing to PayU Finance.",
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
            className={`text-xss/4 font-semibold text-content-primary ${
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

const initialProgress = Object.fromEntries(
  documents.map((d) => [d.id, { position: 0, page: 0, accepted: false }]),
);

export default function PayuReview({ acceptWith = "slider" }) {
  const router = useRouter();
  const [open, setOpen] = useState([documents[0].id]);
  const [progress, setProgress] = useState(initialProgress);
  const [ticks, setTicks] = useState(noTicks);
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
        progress={{ value: doneCount, max: total }}
        action={<NavProgress done={doneCount} total={total} onReset={reset} />}
      />

      <div
        ref={scrollRef}
        className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-4"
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

      <div className="flex flex-col gap-3 border-t border-border-primary bg-background-primary px-4 pt-4 pb-[max(1rem,var(--safe-bottom))]">
        {declarations.map((item) => (
          <DeclarationRow
            key={item.id}
            item={item}
            checked={ticks[item.id]}
            onCheckedChange={(v) => setTicks((t) => ({ ...t, [item.id]: v }))}
          />
        ))}
        <Button
          disabled={!docsDone}
          onClick={() => router.push("/onboarding/otp")}
        >
          Accept and continue
        </Button>
      </div>
    </div>
  );
}
