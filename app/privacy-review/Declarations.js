"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { IconChevronDown } from "@tabler/icons-react";
import BottomSheet from "../components/BottomSheet";
import Button from "../components/Button";
import Checkbox from "../components/Checkbox";
import {
  bureauTermsSections,
  userConsentsSections,
  userConsentsUrl,
} from "../content/payuFinance";
import { PolicyBody } from "./shared";

// Two optional PayU Finance statements, shown in a bottom sheet before moving
// on from the /privacy-review/documents-payu* pages and /onboarding/pan. Each has its own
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

export const noTicks = Object.fromEntries(
  declarations.map((d) => [d.id, false]),
);

// The user consents and the CIBIL & Experian terms as checkboxes, for
// /onboarding/pan-sheet. Both are needed to continue. Their full text is
// whole documents, so "Read full" shows them in a short scroll.
const requiredConsents = [
  {
    id: "user-consents",
    summary: "I give PayU Finance the consents it needs to process my loan.",
    sections: userConsentsSections,
    href: userConsentsUrl,
  },
  {
    id: "bureau-terms",
    summary: "PayU Finance can fetch my credit report from CIBIL and Experian.",
    sections: bureauTermsSections,
  },
];

/** One statement: checkbox, summary, and the full text behind "Read full":
 * `text` (a paragraph) or `sections` (a document, in a short scroll, with
 * a link to `href` when there is one). */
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
        {item.sections ? (
          <div className="flex max-h-56 flex-col gap-3 overflow-y-auto overscroll-contain rounded-lg bg-background-secondary p-3">
            {item.sections.map((section) => (
              <div key={section.id} className="flex flex-col gap-1">
                <p className="text-xss/4 font-bold text-content-primary">
                  {section.title}
                </p>
                <PolicyBody section={section} size="sm" />
              </div>
            ))}
            {item.href && (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="self-start rounded text-xss/4 font-semibold text-content-brand underline outline-none focus-visible:outline-2 focus-visible:outline-border-selected"
              >
                Open the full document
              </a>
            )}
          </div>
        ) : (
          <p className="rounded-lg bg-background-secondary p-3 text-xss/4 text-content-secondary">
            {item.text}
          </p>
        )}
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

/** Both statements in a bottom sheet, shown before moving on. They are
 * optional: "Accept all" and "Decline all" set every box and move on. With
 * only some boxes ticked, the first button becomes "Accept selected" so that
 * choice can be kept. `ticks` is { [id]: boolean }. */
export function DeclarationsSheet({
  open,
  onOpenChange,
  ticks,
  onTicksChange,
  onContinue,
}) {
  const count = declarations.filter((d) => ticks[d.id]).length;
  const partial = count > 0 && count < declarations.length;

  const answerAll = (value) => {
    onTicksChange(Object.fromEntries(declarations.map((d) => [d.id, value])));
    onContinue();
  };

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      title="You’re in control of your data"
      description="Choose how PayU Finance uses it and contacts you. Both are optional."
    >
      <div className="flex flex-col gap-3 pb-[var(--safe-bottom)]">
        {declarations.map((item) => (
          <DeclarationRow
            key={item.id}
            item={item}
            checked={ticks[item.id]}
            onCheckedChange={(v) => onTicksChange({ ...ticks, [item.id]: v })}
          />
        ))}
        <div className="mt-2 flex flex-col gap-3">
          <Button onClick={partial ? onContinue : () => answerAll(true)}>
            {partial ? "Accept selected" : "Accept all"}
          </Button>
          <Button variant="secondary" onClick={() => answerAll(false)}>
            Decline all
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}

const allConsents = [...requiredConsents, ...declarations];

export const noConsentTicks = Object.fromEntries(
  allConsents.map((d) => [d.id, false]),
);

/** Consents in one list, where some are needed to go on: "Continue" keeps the
 * boxes as they are and is enabled once every `required` one is ticked. By
 * default (/onboarding/pan-sheet and the PayU v2 pages) it lists the user
 * consents and the CIBIL & Experian terms (both needed) and the two optional
 * statements. `ticks` is { [id]: boolean }. */
export function ConsentsSheet({
  open,
  onOpenChange,
  ticks,
  onTicksChange,
  onContinue,
  consents = allConsents,
  required = requiredConsents,
  description = "Accept the first two to continue. The rest are optional.",
}) {
  const requiredDone = required.every((d) => ticks[d.id]);

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      title="You’re in control of your data"
      description={description}
    >
      <div className="flex flex-col gap-5 pb-[var(--safe-bottom)]">
        <fieldset className="flex flex-col gap-3">
          <legend className="sr-only">Your consents</legend>
          {consents.map((item) => (
            <DeclarationRow
              key={item.id}
              item={item}
              checked={ticks[item.id]}
              onCheckedChange={(v) => onTicksChange({ ...ticks, [item.id]: v })}
            />
          ))}
        </fieldset>
        <Button disabled={!requiredDone} onClick={onContinue}>
          Continue
        </Button>
      </div>
    </BottomSheet>
  );
}

const dataConsent = declarations.filter((d) => d.id === "payu-payments");

/** The same two statements as DeclarationsSheet, but the PayU data one is
 * needed to continue; only the DND one is optional. */
export function DataConsentSheet(props) {
  return (
    <ConsentsSheet
      {...props}
      consents={declarations}
      required={dataConsent}
      description="Accept the first one to continue. The second is optional."
    />
  );
}
