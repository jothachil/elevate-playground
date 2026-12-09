"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Button as BaseButton } from "@base-ui/react/button";
import { Collapsible } from "@base-ui/react/collapsible";
import {
  IconBuildingBank,
  IconChevronDown,
  IconHomeDollar,
  IconRefresh,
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
import { CardIcon, ConsentCard, StatusBadge } from "../ConsentCards";

// Variant: three PayU Finance documents. Same checklist as
// /privacy-review/documents-consents, with three cards in order: the PayU
// Finance Privacy Policy, the user consents, and the CIBIL & Experian terms,
// then the PayU Payments consent and a household income declaration, each
// accepted with a button. Each card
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

// Accepted with a button, in order, after the documents above.
const declarations = [
  {
    id: "payu-payments",
    title: "PayU Payments consent",
    subtitle: "Data from PayU group companies",
    icon: IconBuildingBank,
    lockedHint: "Accept the CIBIL & Experian T&C first",
    text: 'I authorize and grant my consent to PayU Finance India Private Limited ("PayU Finance"), to collect and process my data/ information (including derivatives / insights generated therefrom) from PayU Finance\'s affiliates, group companies, service providers or business partners (including PayU Payments Private Limited and PayU India Innovations Private Limited); for the purposes of evaluating my credit worthiness, extending loan facilities and/or such other purpose required under law.',
  },
  {
    id: "household-income",
    title: "Household income declaration",
    subtitle: "Income and PEP status",
    icon: IconHomeDollar,
    lockedHint: "Accept the PayU Payments consent first",
    text: "I hereby declare to PayU Finance India Private Limited that my annual household income exceeds INR 3,00,000 (including income of myself, my spouse, and unmarried children). I further confirm that I am not a politically exposed person (PEP) as defined under applicable laws and RBI guidelines. I understand that a PEP includes individuals entrusted with prominent public functions in a foreign country, such as heads of State/Government, senior politicians, judicial or military officers, senior executives of state-owned corporations, and key political party officials.",
  },
];

/** A short declaration: it opens once unlocked, a button accepts it, and it
 * then collapses to its header. The chevron re-opens it to read again. */
function DeclarationCard({ item, locked, accepted, onAccept }) {
  const titleId = `${item.id}-title`;
  const [open, setOpen] = useState(!locked && !accepted);

  // Open as it unlocks, close as it's accepted (or locked again on reset).
  const status = locked ? "locked" : accepted ? "accepted" : "pending";
  const [prevStatus, setPrevStatus] = useState(status);
  if (status !== prevStatus) {
    setPrevStatus(status);
    setOpen(status === "pending");
  }

  return (
    <Collapsible.Root
      open={open}
      onOpenChange={setOpen}
      disabled={locked}
      render={(props) => <section {...props} aria-labelledby={titleId} />}
      className="overflow-hidden rounded-2xl border border-border-primary bg-background-primary"
    >
      <Collapsible.Trigger className="group flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-selected data-disabled:cursor-not-allowed">
        <CardIcon done={accepted} locked={locked} icon={item.icon} />
        <span className="flex min-w-0 flex-1 flex-col">
          <span
            id={titleId}
            className={`text-sm/6 font-bold ${
              locked ? "text-content-tertiary" : "text-content-primary"
            }`}
          >
            {item.title}
          </span>
          <span className="text-xss/4 text-content-secondary">
            {locked ? item.lockedHint : item.subtitle}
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
        <div className="flex flex-col gap-4 px-4 pb-4">
          <p className="rounded-xl bg-background-secondary p-3 text-xs/5 text-content-secondary">
            {item.text}
          </p>
          {!accepted && <Button onClick={onAccept}>I accept</Button>}
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

const noDeclarations = Object.fromEntries(
  declarations.map((d) => [d.id, false]),
);

const initialProgress = Object.fromEntries(
  documents.map((d) => [d.id, { position: 0, page: 0, accepted: false }]),
);

export default function Page() {
  const router = useRouter();
  const [open, setOpen] = useState([documents[0].id]);
  const [progress, setProgress] = useState(initialProgress);
  const [declared, setDeclared] = useState(noDeclarations);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const docsDone = documents.every((d) => progress[d.id].accepted);
  const total = documents.length + declarations.length;
  const doneCount =
    documents.filter((d) => progress[d.id].accepted).length +
    declarations.filter((d) => declared[d.id]).length;
  const allDone = doneCount === total;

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
    setDeclared(noDeclarations);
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

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pt-4 pb-4">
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
          {declarations.map((item, i) => (
            <DeclarationCard
              key={item.id}
              item={item}
              locked={i === 0 ? !docsDone : !declared[declarations[i - 1].id]}
              accepted={declared[item.id]}
              onAccept={() => setDeclared((d) => ({ ...d, [item.id]: true }))}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border-primary bg-background-primary px-4 pt-3 pb-[max(1rem,var(--safe-bottom))]">
        <p className="text-center text-xss/4 text-content-secondary">
          {allDone
            ? "All done"
            : `Accept the documents and declarations · ${doneCount} of ${total} done`}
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
