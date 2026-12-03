"use client";

import { IconCircleCheckFilled } from "@tabler/icons-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import NavBar from "../../components/NavBar";
import SlideToAccept from "../../components/SlideToAccept";
import { toast } from "../../components/Toast";
import {
  privacyPolicySections,
  privacyPolicyTitle,
} from "../../content/privacyPolicy";
import { PolicyBody, PolicyScroll, total } from "../shared";

// Variant E — document window. A short intro, then the policy in a compact
// bordered pane (max 380px) instead of filling the screen.

export default function PrivacyReviewWindow() {
  const [position, setPosition] = useState(0);
  const [acceptedAt, setAcceptedAt] = useState(null);
  const accepted = acceptedAt !== null;
  const direction = useRef(1);

  const page = Math.min(position, total - 1);
  const section = privacyPolicySections[page];
  const complete = accepted || position >= total;

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background-secondary">
      <NavBar backHref="/onboarding" background="bg-background-secondary" />

      <div className="flex min-h-0 flex-1 flex-col gap-5 px-5 pt-0 pb-4">
        {/* Intro — sets expectations before the legal text. */}
        <header className="flex flex-col items-center gap-3 px-2 text-center">
          {/* White-backed illustration; multiply blends its white into the
              grey page so it reads as cut out. */}
          {/* The source art has built-in margins; scale it up inside a
              clipped box so the artwork itself fills ~128px. */}
          <div className="flex size-32 items-center justify-center overflow-hidden">
            <Image
              src="/illustrations/policy-approved.webp"
              alt=""
              width={256}
              height={256}
              priority
              className="size-full scale-[1.2] mix-blend-multiply"
            />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-[20px] leading-7 font-bold text-content-primary">
              Here’s how we use your data
            </h1>
            <p className="text-xs/5 text-balance text-content-secondary">
              What we collect, why we use it,
              <br />
              and who we share it with.
            </p>
          </div>
        </header>

        {/* Document window — one section of the policy per slider position. */}
        <section
          aria-live="polite"
          aria-label={`${privacyPolicyTitle}, section ${page + 1} of ${total}`}
          className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border-primary bg-background-primary shadow-sm"
        >
          <div className="flex flex-col gap-2 border-b border-border-primary px-4 pt-3 pb-3">
            <p
              className={`text-xss/4 font-semibold tabular-nums ${
                complete ? "text-content-primary" : "text-content-brand"
              }`}
            >
              {complete
                ? "All sections reviewed"
                : `Section ${page + 1} of ${total}`}
            </p>
            {/* Progress: one tick per section, filled up to the current one. */}
            <div className="flex gap-1" aria-hidden="true">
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
          </div>

          <PolicyScroll key={section.id} className="flex-1">
            <motion.article
              initial={{ opacity: 0, x: direction.current * 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="flex flex-col gap-3 px-4 pt-4 pb-6"
            >
              <h3 className="text-sm/6 font-bold text-content-primary">
                {section.title}
              </h3>
              <PolicyBody section={section} size="sm" />
            </motion.article>
          </PolicyScroll>
        </section>
      </div>

      {/* Slider */}
      <div className="flex flex-col gap-3 px-4 pt-2 pb-[max(1rem,var(--safe-bottom))]">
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
          surface="raised"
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
            : "Reaching the end accepts the policy."}
        </p>
      </div>
    </div>
  );
}
