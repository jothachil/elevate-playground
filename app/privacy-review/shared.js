"use client";

import { ScrollArea } from "@base-ui/react/scroll-area";
import { IconCircleCheckFilled } from "@tabler/icons-react";
import { useRef, useState } from "react";
import { toast } from "../components/Toast";
import { privacyPolicySections } from "../content/privacyPolicy";

/**
 * Shared pieces for the privacy-review screen and its variants
 * (/privacy-review, /privacy-review/deck, /scrub, /strip).
 */

export const total = privacyPolicySections.length;

/**
 * Slide-to-review state. Slider positions run 0 … total: 0 … total-1 are
 * sections, `total` is the accept position at the end of the track.
 *
 * `sliderProps` spreads onto a Base UI <Slider.Root>: it wires min/max/step,
 * stops a track tap one short of the end (accepting needs a drag or the
 * keyboard), and accepts when the thumb is released at the end.
 */
export function usePolicyReview() {
  const [position, setPosition] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const direction = useRef(1);

  const page = Math.min(position, total - 1);

  const change = (next) => {
    if (next === position) return;
    direction.current = next > position ? 1 : -1;
    setPosition(next);
  };

  const accept = () => {
    setAccepted(true);
    toast.add({
      title: "Privacy policy accepted",
      data: { icon: IconCircleCheckFilled },
    });
  };

  const sliderProps = {
    value: position,
    min: 0,
    max: total,
    step: 1,
    largeStep: 1,
    disabled: accepted,
    onValueChange: (next, details) => {
      const clamped =
        details.reason === "track-press" ? Math.min(next, total - 1) : next;
      if (clamped !== position) navigator.vibrate?.(6);
      change(clamped);
    },
    onValueCommitted: (next, details) => {
      if (next >= total && details.reason !== "track-press") accept();
    },
  };

  return {
    position,
    setPosition: change,
    page,
    section: privacyPolicySections[page],
    atEnd: position >= total,
    accepted,
    accept,
    direction: direction.current,
    sliderProps,
  };
}

export function PolicyBlock({ block, size = "md" }) {
  // sm: compact legal reading size (13/20) for long policy text.
  const text = size === "sm" ? "text-[13px] leading-5" : "text-xs/5";

  if (typeof block === "string") {
    return <p className={`${text} text-content-primary/80`}>{block}</p>;
  }
  if (block.heading) {
    return (
      <h3 className={`${text} pt-2 font-bold text-content-primary`}>
        {block.heading}
      </h3>
    );
  }
  if (block.list) {
    return (
      <ul
        className={`${text} flex list-disc flex-col gap-2 pl-5 text-content-primary/80 marker:text-content-inactive`}
      >
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.table) {
    const [, ...rows] = block.table;
    return (
      <dl className="flex flex-col divide-y divide-border-primary rounded-xl border border-border-primary">
        {rows.map(([term, description]) => (
          <div key={term} className="flex flex-col gap-1 px-3 py-3">
            <dt className="text-xss/4 font-semibold text-content-primary">
              {term}
            </dt>
            <dd className="text-xss/4 text-content-secondary">{description}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return null;
}

export function PolicyBody({ section, size }) {
  return section.body.map((block, i) => (
    <PolicyBlock
      // biome-ignore lint/suspicious/noArrayIndexKey: static content, never reordered
      key={i}
      block={block}
      size={size}
    />
  ));
}

/** Scroll container for a section's text, on Base UI Scroll Area. */
export function PolicyScroll({
  children,
  className = "",
  viewportClassName = "",
}) {
  return (
    <ScrollArea.Root className={`group/scroll relative min-h-0 ${className}`}>
      <ScrollArea.Viewport
        className={`h-full overscroll-contain outline-none focus-visible:outline-2 focus-visible:outline-border-selected ${viewportClassName}`}
      >
        {children}
      </ScrollArea.Viewport>
      {/* Top fade appears once scrolled, so text eases out under the
          header instead of being cut at a hard edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-linear-to-b from-background-primary opacity-0 transition-opacity group-data-overflow-y-start/scroll:opacity-100"
      />
      {/* Fade hints that more text sits below; gone once scrolled to the end. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-background-primary opacity-0 transition-opacity group-data-overflow-y-end/scroll:opacity-100"
      />
      <ScrollArea.Scrollbar className="m-1 flex w-1 justify-center rounded-full opacity-0 transition-opacity data-hovering:opacity-100 data-scrolling:opacity-100">
        <ScrollArea.Thumb className="w-full rounded-full bg-content-tertiary" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
