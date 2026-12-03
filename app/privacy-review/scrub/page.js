"use client";

import { Slider } from "@base-ui/react/slider";
import { IconCheck, IconLock } from "@tabler/icons-react";
import { motion } from "framer-motion";
import NavBar from "../../components/NavBar";
import { privacyPolicySections } from "../../content/privacyPolicy";
import { PolicyBody, PolicyScroll, total, usePolicyReview } from "../shared";

// Variant B — timeline scrubber. Editorial full-bleed reading view on top;
// below, a video-style scrubber with a tick per section and a lock at the
// end. Releasing on the lock accepts.

export default function PrivacyReviewScrub() {
  const review = usePolicyReview();
  const { page, section, atEnd, accepted, direction } = review;

  let hint = "Drag to read each section";
  if (accepted) hint = "Privacy policy accepted";
  else if (atEnd) hint = "Release to accept";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <NavBar title="Privacy policy" backHref="/onboarding" />

      {/* Reading view */}
      <section
        aria-live="polite"
        aria-label={`Section ${page + 1} of ${total}`}
        className="relative min-h-0 flex-1"
      >
        <PolicyScroll key={section.id} className="h-full">
          <motion.article
            initial={{ opacity: 0, y: direction * 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex flex-col gap-3 px-5 pt-6 pb-12"
          >
            <p className="text-[56px] leading-none font-bold text-content-brand tabular-nums">
              {String(page + 1).padStart(2, "0")}
            </p>
            <h2 className="text-[24px] leading-8 font-bold text-content-primary">
              {section.title}
            </h2>
            <PolicyBody section={section} />
          </motion.article>
        </PolicyScroll>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-background-primary" />
      </section>

      {/* Scrubber panel */}
      <div className="flex flex-col gap-4 rounded-t-3xl border-t border-border-primary bg-background-primary px-5 pt-4 pb-6 shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.12)]">
        <div className="flex items-baseline justify-between gap-3">
          <p className="truncate text-[14px] leading-5 font-semibold text-content-primary">
            {section.title}
          </p>
          <p className="shrink-0 text-[12px] leading-4 font-semibold text-content-secondary tabular-nums">
            {page + 1} / {total}
          </p>
        </div>

        <Slider.Root {...review.sliderProps} className="group/slider px-3">
          <Slider.Control className="relative flex h-10 w-full touch-none items-center select-none">
            <Slider.Track className="h-1.5 w-full rounded-full bg-background-secondary">
              <Slider.Indicator
                className={`rounded-full transition-colors ${
                  accepted ? "bg-background-postive" : "bg-background-brand"
                }`}
              />

              {/* A tick per section */}
              {privacyPolicySections.map((s, i) => (
                <span
                  key={s.id}
                  aria-hidden="true"
                  style={{ left: `${(i / total) * 100}%` }}
                  className={`absolute top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors ${
                    i <= review.position
                      ? "bg-background-primary"
                      : "bg-border-primary"
                  }`}
                />
              ))}

              {/* Accept target at the end */}
              <span
                aria-hidden="true"
                className={`absolute top-1/2 left-full flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-colors ${
                  accepted
                    ? "bg-background-postive text-content-inverse-primary"
                    : "bg-background-secondary text-content-secondary"
                }`}
              >
                {accepted ? (
                  <IconCheck size={16} stroke={2.5} />
                ) : (
                  <IconLock size={14} stroke={2} />
                )}
              </span>

              <Slider.Thumb
                getAriaLabel={() => "Scrub through the privacy policy"}
                getAriaValueText={(_, v) =>
                  v >= total
                    ? "Release to accept"
                    : `Section ${v + 1} of ${total}`
                }
                className={`flex size-7 cursor-grab items-center justify-center rounded-full border-2 bg-background-primary shadow-md outline-none transition-[border-color,transform] data-dragging:scale-110 data-dragging:cursor-grabbing data-disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected ${
                  accepted ? "border-border-postive" : "border-border-brand"
                }`}
              >
                {/* Bubble shows while dragging */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 rounded-lg bg-background-inverse-primary px-2 py-1 text-[12px] leading-4 font-semibold whitespace-nowrap text-content-inverse-primary opacity-0 transition-opacity group-data-dragging/slider:opacity-100"
                >
                  {atEnd ? "Accept" : `§ ${page + 1}`}
                </span>
                {accepted && (
                  <IconCheck
                    size={14}
                    stroke={3}
                    className="text-content-postive"
                  />
                )}
              </Slider.Thumb>
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>

        <p
          className={`text-center text-[12px] leading-4 font-semibold ${
            accepted
              ? "text-content-postive"
              : atEnd
                ? "text-content-brand"
                : "text-content-secondary"
          }`}
        >
          {hint}
        </p>
      </div>
    </div>
  );
}
