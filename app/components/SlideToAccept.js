"use client";

import { Slider } from "@base-ui/react/slider";
import { IconCheck, IconChevronsRight } from "@tabler/icons-react";
import { useState } from "react";

/**
 * Slide-to-accept control: a pill track with a draggable thumb that walks
 * through `steps` pages and accepts when it reaches the end.
 *
 *   <SlideToAccept
 *     steps={sections.length}
 *     value={position}
 *     onValueChange={setPosition}
 *     accepted={accepted}
 *     onAccept={() => setAccepted(true)}
 *   />
 *
 * Positions run 0 … steps. Positions 0 … steps-1 are pages; `steps` is the
 * end of the track, and releasing the thumb there calls `onAccept`. A tap on
 * the track can jump between pages but never lands on the end, so accepting
 * always takes a deliberate drag (or keyboard: arrows / End).
 */
export default function SlideToAccept({
  steps,
  value,
  onValueChange,
  accepted = false,
  onAccept,
  label = "Slide to review",
  endLabel = "Release to accept",
  acceptedLabel = "Accepted",
  getStepLabel = (page) => `Page ${page + 1} of ${steps}`,
  ariaLabel = "Slide to review and accept",
  className = "",
  // 'raised' gives a white pill, for use on a grey (background/secondary) page.
  surface = "default",
  // Locks the slider (e.g. until a form is valid). Accepted also locks it.
  disabled = false,
}) {
  const atEnd = value >= steps;
  // Mid-slide the thumb would run over a centred label, so the label only
  // shows at rest (start) and at the end; the screen's own counter carries
  // the page number in between.
  const midway = value > 0 && !atEnd && !accepted;

  // Idle hint — thumb nudges right and a shine sweeps the label — until the
  // first slide. Base UI positions the thumb with the `translate` property,
  // so the nudge animates `transform` and the two compose.
  const [touched, setTouched] = useState(false);
  const locked = disabled && !accepted;
  const hinting = !touched && value === 0 && !accepted && !locked;

  let text = label;
  if (accepted) text = acceptedLabel;
  else if (atEnd) text = endLabel;

  return (
    <Slider.Root
      value={value}
      min={0}
      max={steps}
      step={1}
      largeStep={1}
      thumbAlignment="edge"
      disabled={accepted || disabled}
      onValueChange={(next, details) => {
        // A tap on the track shouldn't accept: stop it one page short.
        const clamped =
          details.reason === "track-press" ? Math.min(next, steps - 1) : next;
        setTouched(true);
        if (clamped !== value) {
          navigator.vibrate?.(6);
          onValueChange(clamped);
        }
      }}
      onValueCommitted={(next, details) => {
        if (next >= steps && details.reason !== "track-press") onAccept?.();
      }}
      className={`group rounded-full p-1 transition-colors ${
        accepted
          ? "bg-background-light-postive"
          : surface === "raised"
            ? "bg-background-primary shadow-sm"
            : "bg-background-secondary"
      } ${className}`}
    >
      <Slider.Control className="relative flex h-14 w-full touch-none items-center select-none">
        <Slider.Track className="h-full w-full rounded-full">
          <Slider.Indicator
            className={`min-w-14 rounded-full transition-colors ${
              accepted
                ? "bg-transparent"
                : atEnd
                  ? "bg-background-light-postive"
                  : "bg-background-light-brand"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 flex items-center justify-center text-xs/5 font-semibold whitespace-nowrap transition-opacity duration-150 ${
              midway ? "opacity-0" : "opacity-100"
            } ${
              hinting
                ? "motion-safe:animate-shimmer motion-safe:bg-linear-to-r motion-safe:from-content-primary motion-safe:via-content-inactive motion-safe:to-content-primary motion-safe:bg-size-[200%_100%] motion-safe:bg-clip-text motion-safe:text-transparent text-content-primary"
                : locked
                  ? "text-content-secondary"
                  : "text-content-primary"
            }`}
          >
            {text}
          </span>
          <Slider.Thumb
            getAriaLabel={() => ariaLabel}
            getAriaValueText={(_, v) =>
              v >= steps ? endLabel : getStepLabel(v)
            }
            className={`flex size-14 cursor-grab items-center justify-center rounded-full text-content-inverse-primary outline-none transition-colors data-dragging:cursor-grabbing ${
              hinting ? "motion-safe:animate-nudge" : ""
            } data-disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected ${
              // Turns green as soon as it reaches the end, before release,
              // so the user sees that letting go here accepts.
              accepted || atEnd
                ? "bg-background-postive"
                : locked
                  ? "bg-content-tertiary"
                  : "bg-background-brand shadow-sm data-dragging:bg-background-pressed-primary-button"
            }`}
          >
            {accepted || atEnd ? (
              <IconCheck size={24} stroke={2.5} />
            ) : (
              <IconChevronsRight size={24} stroke={2.5} />
            )}
          </Slider.Thumb>
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
