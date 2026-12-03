"use client";

import { IconCircleCheckFilled } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import NavBar from "../../components/NavBar";
import SlideToAccept from "../../components/SlideToAccept";
import { privacyPolicySections } from "../../content/privacyPolicy";
import { PolicyBody, PolicyScroll, total, usePolicyReview } from "../shared";

// Variant A — card deck. Each slider step flips the top card away and the
// next section rises from the stack behind it.

const PEEK = 12; // px each card behind sits below the one in front
const DEPTH = 3; // cards rendered in the stack

const flyOut = { x: -380, rotate: -8, y: 0, scale: 1, opacity: 0 };
const sinkBack = { x: 0, rotate: 0, y: PEEK * DEPTH, scale: 0.85, opacity: 0 };

const cardVariants = {
  // Forward: new cards join at the back, the top card flies out left.
  // Backward: the previous card flies back in on top, the back card sinks.
  enter: (dir) => (dir > 0 ? sinkBack : flyOut),
  exit: (dir) => (dir > 0 ? flyOut : sinkBack),
  stack: (depth) => ({
    x: 0,
    rotate: 0,
    y: depth * PEEK,
    scale: 1 - depth * 0.05,
    opacity: 1,
  }),
};

export default function PrivacyReviewDeck() {
  const review = usePolicyReview();
  const { page, accepted, direction } = review;

  const stack = privacyPolicySections
    .slice(page, page + DEPTH)
    .map((section, depth) => ({ section, depth, index: page + depth }));

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <NavBar title="Privacy policy" backHref="/onboarding" />

      <div className="flex flex-col gap-1 px-4 pt-5">
        <h2 className="text-[24px] leading-8 font-bold text-content-primary">
          Before you continue
        </h2>
        <p className="text-[14px] leading-5 text-content-secondary">
          Flip through all {total} sections of our privacy statement.
        </p>
      </div>

      {/* Deck */}
      <section
        aria-live="polite"
        aria-label={`Section ${page + 1} of ${total}`}
        className="relative mx-4 mt-5 mb-6 min-h-0 flex-1"
      >
        <AnimatePresence initial={false} custom={direction}>
          {stack
            .slice()
            .reverse()
            .map(({ section, depth, index }) => (
              <motion.article
                key={section.id}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate={cardVariants.stack(depth)}
                exit="exit"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
                style={{ zIndex: DEPTH - depth, transformOrigin: "50% 100%" }}
                className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-border-primary bg-background-primary shadow-md"
              >
                <header className="flex items-center justify-between border-b border-border-primary px-5 py-3">
                  <span className="text-[12px] leading-4 font-semibold text-content-secondary">
                    Section {index + 1}
                  </span>
                  {accepted && depth === 0 ? (
                    <span className="flex items-center gap-1 text-[12px] leading-4 font-semibold text-content-postive">
                      <IconCircleCheckFilled size={16} />
                      Accepted
                    </span>
                  ) : (
                    <span className="text-[12px] leading-4 font-semibold text-content-brand tabular-nums">
                      {index + 1} / {total}
                    </span>
                  )}
                </header>
                {depth === 0 ? (
                  <PolicyScroll className="flex-1">
                    <div className="flex flex-col gap-3 px-5 py-4">
                      <h3 className="text-[18px] leading-6 font-bold text-content-primary">
                        {section.title}
                      </h3>
                      <PolicyBody section={section} />
                    </div>
                  </PolicyScroll>
                ) : (
                  <p
                    aria-hidden="true"
                    className="px-5 py-4 text-[18px] leading-6 font-bold text-content-primary"
                  >
                    {section.title}
                  </p>
                )}
              </motion.article>
            ))}
        </AnimatePresence>
      </section>

      <div className="flex flex-col gap-3 p-4">
        <SlideToAccept
          steps={total}
          value={review.position}
          onValueChange={review.setPosition}
          accepted={accepted}
          onAccept={review.accept}
          label="Slide to flip"
          getStepLabel={(p) => `Section ${p + 1} of ${total}`}
          acceptedLabel="Privacy policy accepted"
          ariaLabel="Slide to flip through the privacy policy"
        />
      </div>
    </div>
  );
}
