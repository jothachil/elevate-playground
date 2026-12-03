"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Button as BaseButton } from "@base-ui/react/button";
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconCircleCheckFilled,
  IconFileInvoice,
  IconFileText,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useState } from "react";
import Button from "../../components/Button";
import NavBar from "../../components/NavBar";
import SlideToAccept from "../../components/SlideToAccept";
import { toast } from "../../components/Toast";
import { kfsSections } from "../../content/kfs";
import { mitcSections } from "../../content/mitcPlaceholder";
import { PolicyBody, PolicyScroll } from "../shared";

// Variant F — document checklist. Each legal document is an accordion card
// with a status badge. Opening one shows a compact preview with page
// controls and a slide-to-accept; accepting marks it reviewed and opens the
// next. Continue unlocks once every document is reviewed.

const documents = [
  {
    id: "kfs",
    title: "Key facts statement",
    icon: IconFileInvoice,
    sections: kfsSections,
  },
  {
    id: "mitc",
    title: "MITC",
    icon: IconFileText,
    sections: mitcSections,
    placeholder: true,
  },
];

const pagerButton =
  "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-primary bg-background-primary text-content-primary shadow-sm outline-none transition-colors hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected data-disabled:cursor-not-allowed data-disabled:text-content-tertiary data-disabled:shadow-none";

function StatusBadge({ reviewed }) {
  return reviewed ? (
    <span className="flex shrink-0 items-center gap-1 rounded-full bg-background-light-postive py-1 pr-2.5 pl-1.5 text-xss/4 font-semibold text-content-primary">
      <IconCircleCheckFilled
        size={16}
        aria-hidden="true"
        className="text-content-postive"
      />
      Reviewed
    </span>
  ) : (
    <span className="shrink-0 rounded-full bg-background-secondary px-2.5 py-1 text-xss/4 font-semibold text-content-secondary">
      To review
    </span>
  );
}

export default function DocumentsReview() {
  const [open, setOpen] = useState([documents[0].id]);
  const [progress, setProgress] = useState(() =>
    Object.fromEntries(documents.map((d) => [d.id, { pos: 0, page: 0 }])),
  );
  const [reviewed, setReviewed] = useState({});

  const reviewedCount = documents.filter((d) => reviewed[d.id]).length;
  const allReviewed = reviewedCount === documents.length;

  const update = (id, next) =>
    setProgress((p) => ({ ...p, [id]: { ...p[id], ...next } }));

  const accept = (doc) => {
    setReviewed((r) => ({ ...r, [doc.id]: true }));
    toast.add({
      title: `${doc.title} accepted`,
      data: { icon: IconCircleCheckFilled },
    });
    // Let the green state register, then move on to the next document.
    const next = documents.find((d) => d.id !== doc.id && !reviewed[d.id]);
    setTimeout(() => setOpen(next ? [next.id] : []), 600);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background-secondary">
      <NavBar backHref="/onboarding" background="bg-background-secondary" />

      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-4 pb-4">
        <header className="flex flex-col gap-1 px-1">
          <h1 className="text-[20px] leading-7 font-bold text-content-primary">
            Review our documents
          </h1>
          <p className="text-xs/5 text-content-secondary">
            Read and accept each one to continue.
          </p>
        </header>

        <Accordion.Root
          value={open}
          onValueChange={setOpen}
          multiple={false}
          className="flex flex-col gap-3"
        >
          {documents.map((doc) => {
            const N = doc.sections.length;
            const done = Boolean(reviewed[doc.id]);
            const { pos, page } = progress[doc.id];
            const section = doc.sections[page];
            const Icon = doc.icon;

            return (
              <Accordion.Item
                key={doc.id}
                value={doc.id}
                className="overflow-hidden rounded-2xl border border-border-primary bg-background-primary shadow-sm"
              >
                <Accordion.Header render={(props) => <h2 {...props} />}>
                  <Accordion.Trigger className="group flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-selected">
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        done
                          ? "bg-background-light-postive text-content-primary"
                          : "bg-background-light-brand text-content-brand"
                      }`}
                    >
                      <Icon size={20} stroke={2} aria-hidden="true" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-sm/6 font-bold text-content-primary">
                        {doc.title}
                      </span>
                      <span className="text-xss/4 text-content-secondary">
                        {N} sections
                        {doc.placeholder ? " · placeholder text" : ""}
                      </span>
                    </span>
                    <StatusBadge reviewed={done} />
                    <IconChevronDown
                      size={20}
                      stroke={2}
                      aria-hidden="true"
                      className="shrink-0 text-content-secondary transition-transform duration-200 group-data-panel-open:rotate-180"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>

                <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0">
                  <div className="flex flex-col gap-4 px-4 pb-4">
                    {/* Preview with page controls */}
                    <div className="relative h-72 overflow-hidden rounded-xl border border-border-primary">
                      <PolicyScroll
                        key={`${doc.id}-${section.id}`}
                        className="h-full"
                      >
                        <motion.article
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.15 }}
                          className="flex flex-col gap-2 p-4 pb-16"
                        >
                          <p className="text-xss/4 font-semibold text-content-brand">
                            Section {page + 1} of {N}
                          </p>
                          <h3 className="text-xs/5 font-bold text-content-primary">
                            {section.title}
                          </h3>
                          <PolicyBody section={section} size="sm" />
                        </motion.article>
                      </PolicyScroll>

                      <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-2">
                        <BaseButton
                          aria-label="Previous section"
                          disabled={page === 0}
                          onClick={() => {
                            const p = page - 1;
                            update(
                              doc.id,
                              done ? { page: p } : { page: p, pos: p },
                            );
                          }}
                          className={pagerButton}
                        >
                          <IconChevronLeft size={18} stroke={2} />
                        </BaseButton>
                        <span className="rounded-full border border-border-primary bg-background-primary px-3 py-1.5 text-xss/4 font-semibold text-content-primary tabular-nums shadow-sm">
                          {page + 1}/{N}
                        </span>
                        <BaseButton
                          aria-label="Next section"
                          disabled={page >= N - 1}
                          onClick={() => {
                            const p = page + 1;
                            update(
                              doc.id,
                              done ? { page: p } : { page: p, pos: p },
                            );
                          }}
                          className={pagerButton}
                        >
                          <IconChevronRight size={18} stroke={2} />
                        </BaseButton>
                      </div>
                    </div>

                    <SlideToAccept
                      steps={N}
                      value={done ? N : pos}
                      onValueChange={(v) =>
                        update(doc.id, { pos: v, page: Math.min(v, N - 1) })
                      }
                      accepted={done}
                      onAccept={() => accept(doc)}
                      label="Slide to accept"
                      acceptedLabel="Reviewed"
                      getStepLabel={(p) => `Section ${p + 1} of ${N}`}
                      ariaLabel={`Slide to review and accept the ${doc.title}`}
                    />
                  </div>
                </Accordion.Panel>
              </Accordion.Item>
            );
          })}
        </Accordion.Root>
      </div>

      <div className="flex flex-col gap-3 border-t border-border-primary bg-background-primary px-4 pt-3 pb-[max(1rem,var(--safe-bottom))]">
        <p className="text-center text-xss/4 text-content-secondary">
          {reviewedCount} of {documents.length} documents reviewed
        </p>
        <Button disabled={!allReviewed}>Continue</Button>
      </div>
    </div>
  );
}
