"use client";

import { Slider } from "@base-ui/react/slider";
import { IconCheck } from "@tabler/icons-react";
import { motion } from "framer-motion";
import NavBar from "../../components/NavBar";
import {
  privacyPolicySections,
  privacyPolicyTitle,
} from "../../content/privacyPolicy";
import { PolicyBody, PolicyScroll, total, usePolicyReview } from "../shared";

// Variant C — page strip. The policy reads like a printed document; the
// slider is a strip of page thumbnails with a frame you drag across them.
// The last tile is the accept tile.

const GAP = 4; // px between tiles (gap-1)
const TILES = total + 1; // every section + the accept tile
// Frame width = one tile. With edge thumb alignment this lines the frame up
// exactly over each tile.
const frameWidth = `calc((100% - ${GAP * (TILES - 1)}px) / ${TILES})`;

export default function PrivacyReviewStrip() {
  const review = usePolicyReview();
  const { page, section, atEnd, accepted, direction, position } = review;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <NavBar title="Privacy policy" backHref="/onboarding" />

      {/* Paper preview */}
      <section
        aria-live="polite"
        aria-label={`Page ${page + 1} of ${total}`}
        className="flex min-h-0 flex-1 flex-col bg-background-secondary px-4 pt-4"
      >
        <motion.div
          key={section.id}
          initial={{ opacity: 0, x: direction * 32, rotate: direction * 1.5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 40 }}
          className="flex min-h-0 flex-1 flex-col rounded-t-lg bg-background-primary shadow-md"
        >
          <header className="flex items-center justify-between px-5 pt-4 pb-3">
            <span className="text-[10px] leading-4 font-semibold tracking-wide text-content-secondary uppercase">
              {privacyPolicyTitle}
            </span>
            <span className="text-[10px] leading-4 font-semibold text-content-secondary">
              § {page + 1}
            </span>
          </header>
          <PolicyScroll className="flex-1">
            <div className="flex flex-col gap-3 px-5 pb-6">
              <h2 className="border-b border-border-primary pb-3 text-[18px] leading-6 font-bold text-content-primary">
                {page + 1}. {section.title}
              </h2>
              <PolicyBody section={section} />
              <p className="pt-2 text-center text-[12px] leading-4 text-content-tertiary">
                — Page {page + 1} of {total} —
              </p>
            </div>
          </PolicyScroll>
        </motion.div>
      </section>

      {/* Page strip slider */}
      <div className="flex flex-col gap-3 border-t border-border-primary px-4 pt-4 pb-6">
        <div className="flex items-center justify-between">
          <p className="text-[14px] leading-5 font-semibold text-content-primary">
            {accepted ? "All pages reviewed" : "Pages"}
          </p>
          <p
            className={`text-[12px] leading-4 font-semibold ${
              accepted
                ? "text-content-postive"
                : atEnd
                  ? "text-content-brand"
                  : "text-content-secondary"
            }`}
          >
            {accepted
              ? "Accepted"
              : atEnd
                ? "Release to accept"
                : "Drag the frame to ✓ to accept"}
          </p>
        </div>

        <Slider.Root {...review.sliderProps} thumbAlignment="edge">
          <Slider.Control className="relative h-14 w-full touch-none select-none">
            <Slider.Track className="flex h-full w-full gap-1">
              {privacyPolicySections.map((s, i) => {
                const read = accepted || i <= position;
                return (
                  <span
                    key={s.id}
                    aria-hidden="true"
                    className={`flex flex-1 flex-col justify-between rounded-md border p-1 transition-colors ${
                      read
                        ? accepted
                          ? "border-transparent bg-background-light-postive"
                          : "border-transparent bg-background-light-brand"
                        : "border-border-primary bg-background-primary"
                    }`}
                  >
                    <span className="flex flex-col gap-0.5">
                      <span className="h-0.5 w-full rounded-full bg-border-primary" />
                      <span className="h-0.5 w-3/4 rounded-full bg-border-primary" />
                      <span className="h-0.5 w-full rounded-full bg-border-primary" />
                    </span>
                    <span
                      className={`text-center text-[9px] leading-3 font-semibold tabular-nums ${
                        read ? "text-content-primary" : "text-content-inactive"
                      }`}
                    >
                      {i + 1}
                    </span>
                  </span>
                );
              })}

              {/* Accept tile */}
              <span
                aria-hidden="true"
                className={`flex flex-1 items-center justify-center rounded-md transition-colors ${
                  accepted
                    ? "bg-background-postive text-content-inverse-primary"
                    : atEnd
                      ? "bg-background-brand text-content-inverse-primary"
                      : "bg-background-secondary text-content-secondary"
                }`}
              >
                <IconCheck size={14} stroke={3} />
              </span>

              <Slider.Thumb
                getAriaLabel={() => "Drag across the privacy policy pages"}
                getAriaValueText={(_, v) =>
                  v >= total ? "Release to accept" : `Page ${v + 1} of ${total}`
                }
                style={{ width: frameWidth }}
                className={`h-[calc(100%+8px)] cursor-grab rounded-lg border-2 outline-none transition-[border-color,box-shadow] data-dragging:cursor-grabbing data-disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected ${
                  accepted
                    ? "border-border-postive"
                    : "border-border-brand shadow-[0_0_0_4px_var(--background-light-brand)]"
                }`}
              />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </div>
    </div>
  );
}
