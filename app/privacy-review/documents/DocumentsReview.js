"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Button as BaseButton } from "@base-ui/react/button";
import {
  IconArrowsMaximize,
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconFileInvoice,
  IconFileText,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import Button from "../../components/Button";
import NavBar from "../../components/NavBar";
import SlideToAccept from "../../components/SlideToAccept";
import DesktopShell from "../../desktop/DesktopShell";
import DocumentFullscreen, { DownloadButton } from "../DocumentFullscreen";
import NavProgress from "../NavProgress";
import { PolicyBody, PolicyScroll } from "../shared";

// pdf.js needs the browser, so the viewer skips server rendering.
const PdfPageView = dynamic(() => import("../PdfPageView"), { ssr: false });

// Variant F — document checklist. Each legal document is an accordion card
// with a status badge. Opening one shows a compact preview with page
// controls and a slide-to-accept; accepting marks it reviewed and opens the
// next. Continue unlocks once every document is reviewed.

export const defaultDocuments = [
  {
    id: "kfs",
    title: "KFS",
    subtitle: "Key facts statement",
    icon: IconFileInvoice,
    // Rendered as the actual PDF, a page per slider step.
    pdf: "/pdf/kfs-redacted.pdf",
  },
  {
    id: "mitc",
    title: "MITC",
    subtitle: "Most important terms & conditions",
    icon: IconFileText,
    pdf: "/pdf/mitc-redacted.pdf",
  },
];

const pagerButton =
  "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-primary bg-background-primary text-content-primary shadow-sm outline-none transition-colors hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected data-disabled:cursor-not-allowed data-disabled:text-content-tertiary data-disabled:shadow-none";

function StatusBadge({ reviewed }) {
  return reviewed ? (
    <span className="shrink-0 rounded-full bg-background-light-postive px-2.5 py-1 text-xss/4 font-semibold text-content-primary">
      Accepted
    </span>
  ) : (
    <span className="shrink-0 rounded-full bg-background-secondary px-2.5 py-1 text-xss/4 font-semibold text-content-secondary">
      To accept
    </span>
  );
}

/**
 * The documents checklist screen. `documents` lists the cards (default KFS
 * + MITC); `top` is an optional card shown above them. `showBack={false}`
 * hides the nav bar's back button.
 *
 * `lead` adds a first step before the documents, such as a form card:
 * `{ id, done, hint, render: (onDone) => <Accordion.Item value={id} …/>,
 * onReset }`. The documents stay locked (showing `hint`) until it's done,
 * and it counts towards the nav progress.
 */
export default function DocumentsReview({
  documents = defaultDocuments,
  top = null,
  showBack = true,
  desktop = false,
  backHref = "/onboarding",
  lead = null,
}) {
  const firstOpen = lead ? lead.id : documents[0].id;
  const [open, setOpen] = useState([firstOpen]);
  const [progress, setProgress] = useState(() =>
    Object.fromEntries(documents.map((d) => [d.id, { pos: 0, page: 0 }])),
  );
  const [reviewed, setReviewed] = useState({});
  // Page counts for PDF documents, known once each PDF loads.
  const [pdfPages, setPdfPages] = useState({});
  // Document open in the full-screen reader, if any.
  const [expanded, setExpanded] = useState(null);
  // Pending "open the next document" timer, cleared if consents are reset.
  const advanceTimer = useRef(null);
  const expandedDoc = documents.find((d) => d.id === expanded);

  const docsReviewed = documents.filter((d) => reviewed[d.id]).length;
  const leadDone = lead ? lead.done : true;
  const locked = !leadDone;
  const total = documents.length + (lead ? 1 : 0);
  const reviewedCount = docsReviewed + (lead?.done ? 1 : 0);
  const allReviewed = reviewedCount === total;

  // The lead step is done: open the first document still to accept.
  const onLeadDone = () => {
    clearTimeout(advanceTimer.current);
    const next = documents.find((d) => !reviewed[d.id]);
    advanceTimer.current = setTimeout(
      () => setOpen(next ? [next.id] : []),
      600,
    );
  };

  const update = (id, next) =>
    setProgress((p) => ({ ...p, [id]: { ...p[id], ...next } }));

  // Move a document to a page. Before it's reviewed, the slider follows.
  const goTo = (id, p) =>
    update(id, reviewed[id] ? { page: p } : { page: p, pos: p });

  const accept = (doc) => {
    setReviewed((r) => ({ ...r, [doc.id]: true }));
    // Let the green state register, then move on to the next document.
    const next = documents.find((d) => d.id !== doc.id && !reviewed[d.id]);
    advanceTimer.current = setTimeout(
      () => setOpen(next ? [next.id] : []),
      600,
    );
  };

  // Clear every consent and start the review again from the first document.
  const resetConsents = () => {
    clearTimeout(advanceTimer.current);
    setReviewed({});
    setProgress(
      Object.fromEntries(documents.map((d) => [d.id, { pos: 0, page: 0 }])),
    );
    setExpanded(null);
    lead?.onReset?.();
    setOpen([firstOpen]);
  };

  const content = (
    <>
      {top}
      <Accordion.Root
        value={open}
        onValueChange={setOpen}
        multiple={false}
        className="flex flex-col gap-3"
      >
        {lead?.render(onLeadDone)}
        {documents.map((doc) => {
          const isPdf = Boolean(doc.pdf);
          const N = isPdf ? (pdfPages[doc.id] ?? 0) : doc.sections.length;
          const unit = isPdf ? "page" : "section";
          const done = Boolean(reviewed[doc.id]);
          const { pos, page } = progress[doc.id];
          const section = isPdf ? null : doc.sections[page];
          const Icon = doc.icon;

          return (
            <Accordion.Item
              key={doc.id}
              value={doc.id}
              disabled={locked}
              className="overflow-hidden rounded-2xl border border-border-primary bg-background-primary"
            >
              <Accordion.Header render={(props) => <h2 {...props} />}>
                <Accordion.Trigger className="group flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-selected data-disabled:cursor-not-allowed">
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      done
                        ? "bg-background-light-postive text-content-primary"
                        : locked
                          ? "bg-background-secondary text-content-tertiary"
                          : "bg-background-light-brand text-content-brand"
                    }`}
                  >
                    {done ? (
                      <IconCheck size={20} stroke={2.5} aria-hidden="true" />
                    ) : (
                      <Icon size={20} stroke={2} aria-hidden="true" />
                    )}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span
                      className={`text-sm/6 font-bold ${
                        locked
                          ? "text-content-tertiary"
                          : "text-content-primary"
                      }`}
                    >
                      {doc.title}
                    </span>
                    <span className="text-xss/4 text-content-secondary">
                      {locked && lead.hint
                        ? lead.hint
                        : (doc.subtitle ??
                          (isPdf
                            ? N
                              ? `${N} pages · PDF`
                              : "PDF"
                            : `${N} sections`))}
                      {doc.placeholder ? " · placeholder text" : ""}
                    </span>
                  </span>
                  {!locked && <StatusBadge reviewed={done} />}
                  <IconChevronDown
                    size={20}
                    stroke={2}
                    aria-hidden="true"
                    className="shrink-0 text-content-secondary transition-transform duration-200 group-data-disabled:opacity-40 group-data-panel-open:rotate-180"
                  />
                </Accordion.Trigger>
              </Accordion.Header>

              <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0">
                <div className="flex flex-col gap-4 px-4 pb-4">
                  {/* Preview with page controls */}
                  <div
                    className={`relative overflow-hidden rounded-xl border border-border-primary ${
                      isPdf ? "h-64" : "h-72"
                    }`}
                  >
                    {isPdf ? (
                      <PdfPageView
                        file={doc.pdf}
                        page={page}
                        title={doc.title}
                        delay={1500}
                        onLoad={(n) =>
                          setPdfPages((c) => ({ ...c, [doc.id]: n }))
                        }
                      />
                    ) : (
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
                    )}

                    <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-between gap-2 px-3">
                      <div className="flex items-center gap-2">
                        <BaseButton
                          aria-label={`Previous ${unit}`}
                          disabled={page === 0 || N === 0}
                          onClick={() => goTo(doc.id, page - 1)}
                          className={pagerButton}
                        >
                          <IconChevronLeft size={18} stroke={2} />
                        </BaseButton>
                        <span className="rounded-full border border-border-primary bg-background-primary px-3 py-1.5 text-xss/4 font-semibold text-content-primary tabular-nums shadow-sm">
                          {N ? `${page + 1}/${N}` : "–"}
                        </span>
                        <BaseButton
                          aria-label={`Next ${unit}`}
                          disabled={page >= N - 1}
                          onClick={() => goTo(doc.id, page + 1)}
                          className={pagerButton}
                        >
                          <IconChevronRight size={18} stroke={2} />
                        </BaseButton>
                      </div>
                      <div className="flex justify-end gap-1.5">
                        {isPdf && (
                          <>
                            <DownloadButton
                              href={doc.pdf}
                              title={doc.title}
                              className={`${pagerButton} size-8`}
                            />
                            <BaseButton
                              aria-label={`Expand ${doc.title} to full screen`}
                              disabled={N === 0}
                              onClick={() => setExpanded(doc.id)}
                              className={`${pagerButton} size-8`}
                            >
                              <IconArrowsMaximize
                                size={16}
                                stroke={2}
                                aria-hidden="true"
                              />
                            </BaseButton>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <SlideToAccept
                    steps={Math.max(N, 1)}
                    disabled={N === 0}
                    value={done ? N : pos}
                    onValueChange={(v) =>
                      update(doc.id, { pos: v, page: Math.min(v, N - 1) })
                    }
                    accepted={done}
                    onAccept={() => accept(doc)}
                    label="Slide to accept"
                    acceptedLabel="Accepted"
                    getStepLabel={(p) =>
                      `${isPdf ? "Page" : "Section"} ${p + 1} of ${N}`
                    }
                    ariaLabel={`Slide to review and accept the ${doc.title}`}
                  />
                </div>
              </Accordion.Panel>
            </Accordion.Item>
          );
        })}
      </Accordion.Root>
    </>
  );

  const footer = (
    <>
      <p className="text-center text-xss/4 text-content-secondary">
        {allReviewed
          ? "All documents reviewed"
          : `Read and accept each one to continue · ${reviewedCount} of ${total} done`}
      </p>
      <Button disabled={!allReviewed}>Continue</Button>
    </>
  );

  const fullscreen = (
    <DocumentFullscreen
      open={Boolean(expandedDoc)}
      onOpenChange={(o) => !o && setExpanded(null)}
      file={expandedDoc?.pdf}
      title={expandedDoc?.title}
      page={expandedDoc ? progress[expandedDoc.id].page : 0}
      pages={expandedDoc ? pdfPages[expandedDoc.id] : 0}
      onPageChange={(p) => goTo(expandedDoc.id, p)}
    />
  );

  if (desktop) {
    return (
      <DesktopShell
        backHref={backHref}
        title="Review our documents"
        subtitle="Read and accept each one to continue"
        progress={{ value: reviewedCount, max: total }}
        action={
          <NavProgress
            done={reviewedCount}
            total={total}
            onReset={resetConsents}
          />
        }
      >
        <div className="flex flex-col gap-4">{content}</div>
        <div className="flex flex-col gap-3 pt-3">{footer}</div>
        {fullscreen}
      </DesktopShell>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background-secondary">
      <NavBar
        title="Review our documents"
        backHref={backHref}
        showBack={showBack}
        background="bg-background-secondary"
        progress={{ value: reviewedCount, max: total }}
        action={
          <NavProgress
            done={reviewedCount}
            total={total}
            onReset={resetConsents}
          />
        }
      />

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pt-4 pb-4">
        {content}
      </div>

      <div className="flex flex-col gap-3 border-t border-border-primary bg-background-primary px-4 pt-3 pb-[max(1rem,var(--safe-bottom))]">
        {footer}
      </div>

      {fullscreen}
    </div>
  );
}
