"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import {
  IconExternalLink,
  IconReportAnalytics,
  IconShieldLock,
  IconUserCheck,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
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
import {
  DeclarationsSheet,
  noTicks as noDeclarationTicks,
} from "../Declarations";
import NavProgress from "../NavProgress";
import { PolicyBody } from "../shared";

// Variant of /privacy-review/documents-payu: the same three PayU Finance
// documents, read as one continuous scroll instead of slider cards. The
// bottom container always shows one checkbox per document, unlocked in
// order; ticking one scrolls to the end of that document. "Accept and
// continue" needs every box ticked, and opens a bottom sheet with the
// optional declarations before moving on.

const documents = [
  {
    id: "payu-privacy",
    title: "Privacy Policy",
    fullTitle: payuPrivacyTitle,
    consent: "I accept the PayU Finance Privacy Policy",
    sections: payuPrivacySections,
    icon: IconShieldLock,
    href: payuPrivacyUrl,
  },
  {
    id: "user-consents",
    title: "User consents",
    fullTitle: userConsentsTitle,
    consent: "I give the user consents",
    sections: userConsentsSections,
    icon: IconUserCheck,
    href: userConsentsUrl,
  },
  {
    id: "bureau-terms",
    title: "CIBIL & Experian T&C",
    fullTitle: bureauTermsTitle,
    consent: "I accept the CIBIL & Experian T&C",
    sections: bureauTermsSections,
    icon: IconReportAnalytics,
    href: bureauTermsUrl,
  },
];

const noTicks = Object.fromEntries(documents.map((d) => [d.id, false]));

/** One document in the scroll: a header with its icon and link, then
 * every section of it in order. The header sticks to the top of the scroll
 * while its document is on screen, and the next document's header takes
 * its place. */
function DocumentBlock({ doc, index, ref }) {
  const Icon = doc.icon;
  return (
    <section
      ref={ref}
      aria-labelledby={`${doc.id}-title`}
      className="flex flex-col rounded-2xl border border-border-primary bg-background-primary"
    >
      <header className="sticky top-0 z-10 flex items-center gap-3 rounded-t-2xl border-b border-border-primary bg-background-primary px-4 py-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background-secondary text-content-primary">
          <Icon size={20} stroke={1.75} aria-hidden="true" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-xss/4 font-semibold text-content-brand tabular-nums">
            Document {index + 1} of {documents.length}
          </span>
          <h2
            id={`${doc.id}-title`}
            className="text-sm/6 font-bold text-content-primary"
          >
            {doc.title}
          </h2>
        </span>
        <BaseButton
          nativeButton={false}
          render={(props) => (
            <a {...props} href={doc.href} target="_blank" rel="noreferrer" />
          )}
          aria-label={`Open the full ${doc.fullTitle} in a new tab`}
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-primary text-content-primary outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
        >
          <IconExternalLink size={16} stroke={2} aria-hidden="true" />
        </BaseButton>
      </header>

      <div className="flex flex-col gap-4 p-4">
        {doc.sections.map((section) => (
          <article key={section.id} className="flex flex-col gap-2">
            <h3 className="text-xs/5 font-bold text-content-primary">
              {section.title}
            </h3>
            <PolicyBody section={section} size="sm" />
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Page() {
  const router = useRouter();
  const scrollRef = useRef(null);
  const sectionRefs = useRef({});
  const [ticks, setTicks] = useState(noTicks);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [declared, setDeclared] = useState(noDeclarationTicks);

  const total = documents.length;
  const doneCount = documents.filter((d) => ticks[d.id]).length;
  const allTicked = doneCount === total;

  // Bring the end of a document to the bottom of the scroll, so ticking its
  // box moves the reader past it. Only ever scrolls forward.
  const scrollToEnd = (id) => {
    const el = scrollRef.current;
    const section = sectionRefs.current[id];
    if (!el || !section) return;
    const end =
      section.getBoundingClientRect().bottom -
      el.getBoundingClientRect().top +
      el.scrollTop;
    const top = end + 16 - el.clientHeight;
    if (top > el.scrollTop) el.scrollTo({ top, behavior: "smooth" });
  };

  // Boxes go in order: each unlocks once the one before it is ticked, and
  // unticking one also clears every box after it.
  const tick = (id, v) => {
    const i = documents.findIndex((d) => d.id === id);
    setTicks((t) =>
      v
        ? { ...t, [id]: true }
        : {
            ...t,
            ...Object.fromEntries(documents.slice(i).map((d) => [d.id, false])),
          },
    );
    if (v) scrollToEnd(id);
  };

  const reset = () => {
    setTicks(noTicks);
    setDeclared(noDeclarationTicks);
    scrollRef.current?.scrollTo({ top: 0 });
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

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
        {/* Padding lives on this inner wrapper, not the scroller, so the
            sticky headers pin flush to the top edge under the nav. */}
        <div className="flex flex-col gap-3 p-4">
          {documents.map((doc, i) => (
            <DocumentBlock
              key={doc.id}
              doc={doc}
              index={i}
              ref={(node) => {
                sectionRefs.current[doc.id] = node;
              }}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border-primary bg-background-primary px-4 pt-4 pb-[max(1rem,var(--safe-bottom))]">
        <fieldset className="flex flex-col gap-2">
          <legend className="sr-only">Your consents</legend>
          {documents.map((doc, i) => (
            <Checkbox
              key={doc.id}
              checked={ticks[doc.id]}
              disabled={i > 0 && !ticks[documents[i - 1].id]}
              onCheckedChange={(v) => tick(doc.id, v)}
              className="rounded-xl border border-border-primary p-3 [&>span]:text-xss/4"
            >
              {doc.consent}
            </Checkbox>
          ))}
        </fieldset>

        <Button disabled={!allTicked} onClick={() => setSheetOpen(true)}>
          Accept and continue
        </Button>
      </div>

      <DeclarationsSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        ticks={declared}
        onTicksChange={setDeclared}
        onContinue={() => router.push("/onboarding/otp")}
      />
    </div>
  );
}
