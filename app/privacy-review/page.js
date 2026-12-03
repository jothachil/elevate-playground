"use client";

import { IconCircleCheckFilled } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import NavBar from "../components/NavBar";
import SlideToAccept from "../components/SlideToAccept";
import { toast } from "../components/Toast";
import {
  privacyPolicySections,
  privacyPolicyTitle,
} from "../content/privacyPolicy";
import { PolicyBody, PolicyScroll, total } from "./shared";

export default function PrivacyReview() {
  const [position, setPosition] = useState(0);
  const [acceptedAt, setAcceptedAt] = useState(null);
  const accepted = acceptedAt !== null;
  const direction = useRef(1);

  const page = Math.min(position, total - 1);
  const section = privacyPolicySections[page];
  const complete = accepted || position >= total;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <NavBar title="Privacy policy" backHref="/onboarding" />

      {/* Preview — one section of the policy per slider position. */}
      <section
        aria-live="polite"
        aria-label={`${privacyPolicyTitle}, section ${page + 1} of ${total}`}
        className="flex min-h-0 flex-1 flex-col"
      >
        {/* Progress: one tick per section, filled up to the current one. */}
        <div className="flex gap-1 px-5 pt-3 pb-1" aria-hidden="true">
          {privacyPolicySections.map((s, i) => (
            <span
              key={s.id}
              className={`h-1 flex-1 rounded-full transition-colors ${
                complete
                  ? "bg-background-postive"
                  : i <= page
                    ? "bg-background-brand"
                    : "bg-border-primary"
              }`}
            />
          ))}
        </div>

        <PolicyScroll key={section.id} className="flex-1">
          <motion.article
            initial={{ opacity: 0, x: direction.current * 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="flex flex-col gap-3 px-5 pt-6 pb-8"
          >
            <header className="flex flex-col gap-1">
              <p className="text-xss/4 font-semibold text-content-brand tabular-nums">
                Section {page + 1} of {total}
              </p>
              <h2 className="text-lg/6 font-bold text-content-primary">
                {section.title}
              </h2>
            </header>
            <PolicyBody section={section} size="sm" />
          </motion.article>
        </PolicyScroll>
      </section>

      {/* Slider */}
      <div className="flex flex-col gap-3 border-t border-border-primary px-4 pt-4 pb-[max(1rem,var(--safe-bottom))]">
        <SlideToAccept
          steps={total}
          value={position}
          onValueChange={(next) => {
            direction.current = next >= position ? 1 : -1;
            setPosition(next);
          }}
          accepted={accepted}
          onAccept={() => {
            setAcceptedAt(new Date());
            toast.add({
              title: "Privacy policy accepted",
              data: { icon: IconCircleCheckFilled },
            });
          }}
          getStepLabel={(p) => `Section ${p + 1} of ${total}`}
          acceptedLabel="Privacy policy accepted"
          ariaLabel="Slide to review the privacy policy"
        />
        <p className="text-center text-xss/4 text-content-secondary">
          {accepted
            ? `Accepted on ${acceptedAt.toLocaleString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
              })}`
            : "Slide through every section. Reaching the end accepts the policy."}
        </p>
      </div>
    </div>
  );
}
