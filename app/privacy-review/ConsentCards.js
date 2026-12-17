"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Button as BaseButton } from "@base-ui/react/button";
import {
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconExternalLink,
  IconFileText,
  IconLock,
  IconShieldLock,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import Checkbox from "../components/Checkbox";
import SlideToAccept from "../components/SlideToAccept";
import {
  privacyPolicySections,
  privacyPolicyTitle,
  privacyPolicyUrl,
} from "../content/privacyPolicy";
import {
  termsSections,
  termsTitle,
  termsUrl,
} from "../content/termsAndConditions";
import { PolicyBody, PolicyScroll } from "./shared";

// The T&C and Privacy Policy consent cards, used by /onboarding/two-sliders
// and the PayU Finance consent pages. Render ConsentCard inside an
// Accordion.Root.

export const consentDocuments = [
  {
    id: "terms",
    name: "T&C",
    title: "Terms & Conditions",
    subtitle: "Including Equifax Credit Information terms",
    previewTitle: termsTitle,
    sections: termsSections,
    icon: IconFileText,
    href: termsUrl,
  },
  {
    id: "privacy",
    name: "Privacy Policy",
    title: "Privacy Policy",
    subtitle: "How LazyPay uses your data",
    previewTitle: privacyPolicyTitle,
    sections: privacyPolicySections,
    icon: IconShieldLock,
    href: privacyPolicyUrl,
  },
];

const triggerClass =
  "group flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-selected data-disabled:cursor-not-allowed";

const pagerButton =
  "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-primary bg-background-primary text-content-primary shadow-sm outline-none transition-colors hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected data-disabled:cursor-not-allowed data-disabled:text-content-tertiary data-disabled:shadow-none";

const panelClass =
  "h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0";

// One document: a collapsible card whose panel shows the current section,
// with previous / next controls, and a slide-to-accept. Slider positions:
// 0 … total-1 = sections, total = accept. `state` is { position, page,
// accepted }; `onChange` gets a patch of position and page.
// `acceptWith="checkbox"` swaps the slider for an "I accept" checkbox under
// the preview; unticking it sets `accepted` back to false via `onChange`.
export function ConsentCard({
  doc,
  state,
  locked,
  lockedHint = "Enter your mobile number first",
  onChange,
  onAccept,
  acceptWith = "slider",
}) {
  const { sections } = doc;
  const total = sections.length;
  const { position, accepted } = state;
  const page = state.page ?? Math.min(position, total - 1);
  const section = sections[page];

  // Move to a section. Before it's accepted, the slider follows.
  const goTo = (p) =>
    onChange(accepted ? { page: p } : { page: p, position: p });
  const Icon = doc.icon;

  return (
    <Accordion.Item
      value={doc.id}
      data-consent={doc.id}
      disabled={locked}
      className="overflow-hidden rounded-2xl border border-border-primary bg-background-primary"
    >
      <Accordion.Header render={(props) => <h2 {...props} />}>
        <Accordion.Trigger className={triggerClass}>
          <CardIcon done={accepted} locked={locked} icon={Icon} />
          <span className="flex min-w-0 flex-1 flex-col">
            <span
              className={`text-sm/6 font-bold ${
                locked ? "text-content-tertiary" : "text-content-primary"
              }`}
            >
              {doc.title}
            </span>
            <span className="text-xss/4 text-content-secondary">
              {locked ? lockedHint : doc.subtitle}
            </span>
          </span>
          {!locked && <StatusBadge done={accepted} />}
          <IconChevronDown
            size={20}
            stroke={2}
            aria-hidden="true"
            className="shrink-0 text-content-secondary transition-transform duration-200 group-data-disabled:opacity-40 group-data-panel-open:rotate-180"
          />
        </Accordion.Trigger>
      </Accordion.Header>

      <Accordion.Panel className={panelClass}>
        <div className="flex flex-col gap-4 px-4 pb-4">
          {/* Preview with section controls, as in /privacy-review/documents */}
          <div className="relative h-72 overflow-hidden rounded-xl border border-border-primary">
            <PolicyScroll key={section.id} className="h-full">
              <motion.article
                aria-live="polite"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col gap-2 p-4 pb-16"
              >
                <p className="text-xss/4 font-semibold text-content-brand tabular-nums">
                  Section {page + 1} of {total}
                </p>
                <h3 className="text-xs/5 font-bold text-content-primary">
                  {section.title}
                </h3>
                <PolicyBody section={section} size="sm" />
              </motion.article>
            </PolicyScroll>

            <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-between gap-2 px-3">
              <div className="flex items-center gap-2">
                <BaseButton
                  aria-label="Previous section"
                  disabled={page === 0}
                  onClick={() => goTo(page - 1)}
                  className={pagerButton}
                >
                  <IconChevronLeft size={18} stroke={2} />
                </BaseButton>
                <span className="rounded-full border border-border-primary bg-background-primary px-3 py-1.5 text-xss/4 font-semibold text-content-primary tabular-nums shadow-sm">
                  {page + 1}/{total}
                </span>
                <BaseButton
                  aria-label="Next section"
                  disabled={page >= total - 1}
                  onClick={() => goTo(page + 1)}
                  className={pagerButton}
                >
                  <IconChevronRight size={18} stroke={2} />
                </BaseButton>
              </div>
              {doc.href && (
                <BaseButton
                  nativeButton={false}
                  render={(props) => (
                    <a
                      {...props}
                      href={doc.href}
                      target="_blank"
                      rel="noreferrer"
                    />
                  )}
                  aria-label={`Open the full ${doc.previewTitle} in a new tab`}
                  className={`${pagerButton} size-8`}
                >
                  <IconExternalLink size={16} stroke={2} aria-hidden="true" />
                </BaseButton>
              )}
            </div>
          </div>

          {acceptWith === "checkbox" ? (
            <Checkbox
              checked={accepted}
              onCheckedChange={(v) =>
                v ? onAccept() : onChange({ accepted: false })
              }
              className="rounded-xl border border-border-primary p-3"
            >
              {doc.consentLabel ?? `I accept the ${doc.title}`}
            </Checkbox>
          ) : (
            <SlideToAccept
              steps={total}
              value={accepted ? total : position}
              onValueChange={(next) =>
                onChange({ position: next, page: Math.min(next, total - 1) })
              }
              accepted={accepted}
              onAccept={onAccept}
              label={`Slide to accept ${doc.name}`}
              endLabel="Release to accept"
              acceptedLabel={`${doc.name} accepted`}
              getStepLabel={(p) => `Section ${p + 1} of ${total}`}
              ariaLabel={`Slide to review and accept the ${doc.name}`}
            />
          )}
        </div>
      </Accordion.Panel>
    </Accordion.Item>
  );
}

export function StatusBadge({ done }) {
  return done ? (
    <span className="shrink-0 rounded-full bg-background-light-postive px-2.5 py-1 text-xss/4 font-semibold text-content-primary">
      Accepted
    </span>
  ) : (
    <span className="shrink-0 rounded-full bg-background-secondary px-2.5 py-1 text-xss/4 font-semibold text-content-secondary">
      To accept
    </span>
  );
}

export function CardIcon({ done, locked, icon: Icon }) {
  let tone = "bg-background-light-brand text-content-brand";
  if (done) tone = "bg-background-light-postive text-content-primary";
  else if (locked) tone = "bg-background-secondary text-content-tertiary";
  return (
    <span
      className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors ${tone}`}
    >
      {done ? (
        <IconCheck size={20} stroke={2.5} aria-hidden="true" />
      ) : locked ? (
        <IconLock size={20} stroke={2} aria-hidden="true" />
      ) : (
        <Icon size={20} stroke={2} aria-hidden="true" />
      )}
    </span>
  );
}
