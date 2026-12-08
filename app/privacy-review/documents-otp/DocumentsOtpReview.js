"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Button as BaseButton } from "@base-ui/react/button";
import {
  IconArrowsMaximize,
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconCircleCheckFilled,
  IconFileInvoice,
  IconLock,
  IconMessage2Check,
  IconRefresh,
  IconShoppingBag,
} from "@tabler/icons-react";
import { useAtomValue } from "jotai";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import BottomSheet from "../../components/BottomSheet";
import Button from "../../components/Button";
import NavBar from "../../components/NavBar";
import OTPField from "../../components/OTPField";
import SlideToAccept from "../../components/SlideToAccept";
import { debugFlagAtoms } from "../../state/debugFlags";
import DocumentFullscreen, { DownloadButton } from "../DocumentFullscreen";

// pdf.js needs the browser, so the viewer skips server rendering.
const PdfPageView = dynamic(() => import("../PdfPageView"), { ssr: false });

// Variant G — documents + OTP. Same checklist as /privacy-review/documents,
// but the second card confirms consent with a one-time passcode instead of a
// second document. The OTP card unlocks once the utilisation advice is accepted.

const KFS = {
  id: "kfs",
  title: "Utilisation advice",
  subtitle: "How your credit line can be used",
  pdf: "/pdf/kfs-redacted.pdf",
};

// Sample orders this consent is for, one per plan type. The debug panel's
// "Pay in 3 plan" flag picks which one the screen shows.
const plans = {
  emi: {
    merchant: "Myntra",
    amount: "₹3,000",
    summary: "₹527/m × 6 months",
    headline: "₹527/m x 6m",
    caption: "First EMI due on 5 Jan 2027",
    rows: [
      ["Loan principal", "₹3,000"],
      ["Interest @18% p.a", "₹162"],
    ],
    total: { label: "Total payable (in 6 EMIs)", value: "₹3,162" },
  },
  payIn3: {
    merchant: "Myntra",
    amount: "₹1,500",
    summary: "Pay in 3 · ₹500 × 3",
    headline: "Pay in 3",
    caption: "Order amount ₹1,500",
    instalments: [
      ["5 Jan 2027", "₹500"],
      ["5 Feb 2027", "₹500"],
      ["5 Mar 2027", "₹500"],
    ],
  },
};

const FEE_NOTE = "One time processing fee of ₹100 + GST will be applicable";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;
// Prototype only: this code fails, any other code verifies.
const WRONG_CODE = "000000";

const pagerButton =
  "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-primary bg-background-primary text-content-primary shadow-sm outline-none transition-colors hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected data-disabled:cursor-not-allowed data-disabled:text-content-tertiary data-disabled:shadow-none";

const triggerClass =
  "group flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-selected data-disabled:cursor-not-allowed";

const panelClass =
  "h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0";

function StatusBadge({ done, doneLabel, todoLabel }) {
  return done ? (
    <span className="flex shrink-0 items-center gap-1 rounded-full bg-background-light-postive py-1 pr-2.5 pl-1.5 text-xss/4 font-semibold text-content-primary">
      <IconCircleCheckFilled
        size={16}
        aria-hidden="true"
        className="text-content-postive"
      />
      {doneLabel}
    </span>
  ) : (
    <span className="shrink-0 rounded-full bg-background-secondary px-2.5 py-1 text-xss/4 font-semibold text-content-secondary">
      {todoLabel}
    </span>
  );
}

function CardIcon({ done, locked, icon: Icon }) {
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

function Chevron() {
  return (
    <IconChevronDown
      size={20}
      stroke={2}
      aria-hidden="true"
      className="shrink-0 text-content-secondary transition-transform duration-200 group-data-disabled:opacity-40 group-data-panel-open:rotate-180"
    />
  );
}

/** Pie showing how much of the order is paid after instalment `n` of
 * `of`; the last one is a filled check. */
function InstalmentPie({ n, of }) {
  if (n === of) {
    return (
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border-primary">
        <span className="flex size-7 items-center justify-center rounded-full bg-background-postive text-content-inverse-primary">
          <IconCheck size={16} stroke={3} aria-hidden="true" />
        </span>
      </span>
    );
  }
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border-primary">
      <span
        style={{
          background: `conic-gradient(var(--background-postive) ${(n / of) * 100}%, transparent 0)`,
        }}
        className="size-7 rounded-full"
      />
    </span>
  );
}

/** Plan details sheet, in the EMI or Pay in 3 layout. */
function PlanDetailsSheet({ plan, open, onOpenChange }) {
  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      title="Plan details"
      titleSize="lg"
      surface="secondary"
    >
      <div className="flex flex-col gap-5 pb-[var(--safe-bottom)]">
        <div className="overflow-hidden rounded-2xl border border-border-primary bg-background-primary">
          <div className="flex flex-col border-b border-border-primary px-4 py-3">
            <span className="text-[10px] leading-4 font-medium tracking-[1px] text-content-secondary uppercase">
              Plan
            </span>
            <span className="text-[20px] leading-7 font-bold text-content-primary tabular-nums">
              {plan.headline}
            </span>
            <span className="text-xs/5 text-content-secondary">
              {plan.caption}
            </span>
          </div>

          {plan.instalments ? (
            <ol className="flex flex-col py-1">
              {plan.instalments.map(([date, amount], i) => (
                <li
                  key={date}
                  className="flex items-center justify-between gap-3 border-b border-border-primary px-4 py-3 last:border-b-0"
                >
                  <span className="flex items-center gap-3">
                    <InstalmentPie n={i + 1} of={plan.instalments.length} />
                    <span className="text-xs/5 font-semibold text-content-primary">
                      <span className="sr-only">
                        Instalment {i + 1} of {plan.instalments.length},{" "}
                      </span>
                      {date}
                    </span>
                  </span>
                  <span className="text-[16px] leading-6 font-semibold text-content-primary tabular-nums">
                    {amount}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <dl className="flex flex-col gap-3 p-4">
              {plan.rows.map(([term, value]) => (
                <div
                  key={term}
                  className="flex justify-between gap-4 text-xs/5"
                >
                  <dt className="text-content-primary">{term}</dt>
                  <dd className="font-semibold text-content-primary tabular-nums">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="flex items-start justify-between gap-4 border-t border-border-primary p-4 text-xs/5">
            <div className="flex flex-col">
              {plan.total && (
                <span className="font-semibold text-content-primary">
                  {plan.total.label}
                </span>
              )}
              <span className="text-content-secondary">{FEE_NOTE}</span>
            </div>
            {plan.total && (
              <span className="shrink-0 font-semibold text-content-primary tabular-nums">
                {plan.total.value}
              </span>
            )}
          </div>
        </div>

        <Button onClick={() => onOpenChange(false)}>Ok, I got it</Button>
      </div>
    </BottomSheet>
  );
}

/** What this consent pays for: merchant, amount and plan. The plan details
 * open in a bottom sheet. */
function TransactionSummary() {
  const [open, setOpen] = useState(false);
  const plan = useAtomValue(debugFlagAtoms.payIn3) ? plans.payIn3 : plans.emi;

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border-primary bg-background-primary p-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background-light-brand text-content-brand">
        <IconShoppingBag size={20} stroke={2} aria-hidden="true" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-baseline justify-between gap-2">
          <span className="truncate text-sm/6 font-bold text-content-primary">
            {plan.merchant}
          </span>
          <span className="shrink-0 text-sm/6 font-bold text-content-primary tabular-nums">
            {plan.amount}
          </span>
        </span>
        <span className="flex items-center justify-between gap-2">
          <span className="text-xss/4 text-content-secondary tabular-nums">
            {plan.summary}
          </span>
          <BaseButton
            onClick={() => setOpen(true)}
            className="-my-1 flex shrink-0 cursor-pointer items-center gap-0.5 rounded py-1 text-xss/4 font-semibold text-content-brand outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
          >
            View details
            <IconChevronRight size={14} stroke={2.5} aria-hidden="true" />
          </BaseButton>
        </span>
      </div>

      <PlanDetailsSheet plan={plan} open={open} onOpenChange={setOpen} />
    </div>
  );
}

/**
 * The documents + OTP screen. `summary` picks the card at the top:
 * "transaction" (merchant, amount, plan details sheet) or "none".
 */
export default function DocumentsOtpReview({ summary = "transaction" }) {
  const [open, setOpen] = useState([KFS.id]);
  const [kfs, setKfs] = useState({ pos: 0, page: 0 });
  const [kfsDone, setKfsDone] = useState(false);
  const [pages, setPages] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const [code, setCode] = useState("");
  // null | "verifying" | "error" | "verified"
  const [otpStatus, setOtpStatus] = useState(null);
  const [resendIn, setResendIn] = useState(0);
  const timers = useRef([]);

  const verified = otpStatus === "verified";
  const doneCount = Number(kfsDone) + Number(verified);
  const allDone = doneCount === 2;

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Resend countdown, started when the code is sent.
  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const goTo = (p) =>
    setKfs((s) => (kfsDone ? { ...s, page: p } : { pos: p, page: p }));

  const acceptKfs = () => {
    setKfsDone(true);
    // The code goes out as the advice is accepted; then open the OTP card.
    setResendIn(RESEND_SECONDS);
    later(() => setOpen(["otp"]), 600);
  };

  const changeCode = (next) => {
    setCode(next);
    if (otpStatus === "error") setOtpStatus(null);
    if (next.length === OTP_LENGTH) {
      setOtpStatus("verifying");
      later(() => {
        if (next === WRONG_CODE) {
          setOtpStatus("error");
        } else {
          setOtpStatus("verified");
          later(() => setOpen([]), 800);
        }
      }, 900);
    }
  };

  const resend = () => {
    setCode("");
    setOtpStatus(null);
    setResendIn(RESEND_SECONDS);
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setKfs({ pos: 0, page: 0 });
    setKfsDone(false);
    setExpanded(false);
    setCode("");
    setOtpStatus(null);
    setResendIn(0);
    setOpen([KFS.id]);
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

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pt-4 pb-4">
        {summary === "transaction" && <TransactionSummary />}
        <Accordion.Root
          value={open}
          onValueChange={setOpen}
          multiple={false}
          className="flex flex-col gap-3"
        >
          {/* 1 — Utilisation advice document */}
          <Accordion.Item
            value={KFS.id}
            className="overflow-hidden rounded-2xl border border-border-primary bg-background-primary"
          >
            <Accordion.Header render={(props) => <h2 {...props} />}>
              <Accordion.Trigger className={triggerClass}>
                <CardIcon done={kfsDone} icon={IconFileInvoice} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm/6 font-bold text-content-primary">
                    {KFS.title}
                  </span>
                  <span className="text-xss/4 text-content-secondary">
                    {KFS.subtitle}
                  </span>
                </span>
                <StatusBadge
                  done={kfsDone}
                  doneLabel="Reviewed"
                  todoLabel="To review"
                />
                <Chevron />
              </Accordion.Trigger>
            </Accordion.Header>

            <Accordion.Panel className={panelClass}>
              <div className="flex flex-col gap-4 px-4 pb-4">
                <div className="relative h-64 overflow-hidden rounded-xl border border-border-primary">
                  <PdfPageView
                    file={KFS.pdf}
                    page={kfs.page}
                    title={KFS.title}
                    delay={1500}
                    onLoad={setPages}
                  />

                  <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-between gap-2 px-3">
                    <div className="flex items-center gap-2">
                      <BaseButton
                        aria-label="Previous page"
                        disabled={kfs.page === 0 || pages === 0}
                        onClick={() => goTo(kfs.page - 1)}
                        className={pagerButton}
                      >
                        <IconChevronLeft size={18} stroke={2} />
                      </BaseButton>
                      <span className="rounded-full border border-border-primary bg-background-primary px-3 py-1.5 text-xss/4 font-semibold text-content-primary tabular-nums shadow-sm">
                        {pages ? `${kfs.page + 1}/${pages}` : "–"}
                      </span>
                      <BaseButton
                        aria-label="Next page"
                        disabled={kfs.page >= pages - 1}
                        onClick={() => goTo(kfs.page + 1)}
                        className={pagerButton}
                      >
                        <IconChevronRight size={18} stroke={2} />
                      </BaseButton>
                    </div>
                    <div className="flex justify-end gap-1.5">
                      <DownloadButton
                        href={KFS.pdf}
                        title={KFS.title}
                        className={`${pagerButton} size-8`}
                      />
                      <BaseButton
                        aria-label={`Expand ${KFS.title} to full screen`}
                        disabled={pages === 0}
                        onClick={() => setExpanded(true)}
                        className={`${pagerButton} size-8`}
                      >
                        <IconArrowsMaximize
                          size={16}
                          stroke={2}
                          aria-hidden="true"
                        />
                      </BaseButton>
                    </div>
                  </div>
                </div>

                <SlideToAccept
                  steps={Math.max(pages, 1)}
                  disabled={pages === 0}
                  value={kfsDone ? pages : kfs.pos}
                  onValueChange={(v) =>
                    setKfs({ pos: v, page: Math.min(v, pages - 1) })
                  }
                  accepted={kfsDone}
                  onAccept={acceptKfs}
                  label="Slide to accept"
                  acceptedLabel="Reviewed"
                  getStepLabel={(p) => `Page ${p + 1} of ${pages}`}
                  ariaLabel="Slide to review and accept the utilisation advice"
                />
              </div>
            </Accordion.Panel>
          </Accordion.Item>

          {/* 2 — OTP confirmation, unlocked by accepting the utilisation advice */}
          <Accordion.Item
            value="otp"
            disabled={!kfsDone}
            className="overflow-hidden rounded-2xl border border-border-primary bg-background-primary"
          >
            <Accordion.Header render={(props) => <h2 {...props} />}>
              <Accordion.Trigger className={triggerClass}>
                <CardIcon
                  done={verified}
                  locked={!kfsDone}
                  icon={IconMessage2Check}
                />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span
                    className={`text-sm/6 font-bold ${
                      kfsDone ? "text-content-primary" : "text-content-tertiary"
                    }`}
                  >
                    Confirm with OTP
                  </span>
                  <span className="text-xss/4 text-content-secondary">
                    {kfsDone
                      ? "Sign your consent"
                      : "Accept the utilisation advice first"}
                  </span>
                </span>
                {kfsDone && (
                  <StatusBadge
                    done={verified}
                    doneLabel="Verified"
                    todoLabel="To verify"
                  />
                )}
                <Chevron />
              </Accordion.Trigger>
            </Accordion.Header>

            <Accordion.Panel className={panelClass}>
              <div className="flex flex-col items-center gap-4 px-4 pt-1 pb-5">
                <p className="text-center text-xs/5 text-content-secondary">
                  Enter the 6-digit code sent to{" "}
                  <span className="font-semibold text-content-primary">
                    +91 ••••• •3210
                  </span>
                </p>

                <OTPField
                  value={code}
                  onChange={changeCode}
                  length={OTP_LENGTH}
                  status={
                    otpStatus === "error" || otpStatus === "verified"
                      ? otpStatus
                      : null
                  }
                  error="That code didn’t match. Check it and try again."
                  label="One-time passcode sent to your phone"
                  className="flex flex-col items-center [&_input]:h-14 [&_input]:w-11 [&_input]:disabled:bg-background-secondary"
                />

                <p
                  aria-live="polite"
                  className="flex min-h-5 items-center gap-1.5 text-xs/5"
                >
                  {otpStatus === "verifying" && (
                    <>
                      <span className="size-3.5 animate-spin rounded-full border-2 border-border-primary border-t-content-brand" />
                      <span className="text-content-secondary">Verifying…</span>
                    </>
                  )}
                  {verified && (
                    <span className="font-semibold text-content-postive">
                      Consent confirmed
                    </span>
                  )}
                  {!otpStatus || otpStatus === "error" ? (
                    resendIn > 0 ? (
                      <span className="text-content-secondary tabular-nums">
                        Resend code in 0:{String(resendIn).padStart(2, "0")}
                      </span>
                    ) : (
                      <BaseButton
                        onClick={resend}
                        className="cursor-pointer rounded font-semibold text-content-brand outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
                      >
                        Resend code
                      </BaseButton>
                    )
                  ) : null}
                </p>
              </div>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion.Root>
      </div>

      <div className="flex flex-col gap-3 border-t border-border-primary bg-background-primary px-4 pt-3 pb-[max(1rem,var(--safe-bottom))]">
        <p className="text-center text-xss/4 text-content-secondary">
          {allDone
            ? "All done"
            : `Accept the advice and confirm with OTP · ${doneCount} of 2 done`}
        </p>
        <Button disabled={!allDone}>Continue</Button>
      </div>

      <DocumentFullscreen
        open={expanded}
        onOpenChange={(o) => !o && setExpanded(false)}
        file={KFS.pdf}
        title={KFS.title}
        page={kfs.page}
        pages={pages}
        onPageChange={goTo}
      />
    </div>
  );
}
