"use client";

import { Progress } from "@base-ui/react/progress";
import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * Top navigation bar — back arrow + title.
 *
 *   <NavBar title="Short Title" backHref="/somewhere" />
 *
 * Pass `backHref` to navigate to a specific route, or omit it to go back in
 * history. Omit `title` for a back-only bar (no divider) when the screen has
 * its own heading. Pass `background` (a bg-* class) to match a tinted page.
 * Pass `action` to put a control (e.g. an icon button) at the right end.
 * Pass `showBack={false}` for a screen with no way back (title only).
 * Pass `progress={{ value, max }}` on a multi-step screen to draw a thin
 * progress bar along the bottom edge (it replaces the bottom border).
 * Sticks to the top of the mobile frame.
 */
export default function NavBar({
  title,
  backHref,
  background = "bg-background-primary",
  action,
  showBack = true,
  progress,
}) {
  const router = useRouter();

  const backClassName =
    "-m-2 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg p-2 text-content-primary outline-none transition-colors hover:bg-background-pressed-secondary-button focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected";

  return (
    <header
      className={`sticky top-0 z-10 flex items-center gap-4 ${background} px-5 py-4 ${
        title && !progress ? "border-b border-border-primary" : ""
      }`}
    >
      {!showBack ? null : backHref ? (
        <Link href={backHref} aria-label="Back" className={backClassName}>
          <IconArrowLeft size={24} stroke={2} />
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Back"
          className={backClassName}
        >
          <IconArrowLeft size={24} stroke={2} />
        </button>
      )}
      {title && (
        <h1 className="text-[18px] leading-6 font-bold text-content-primary">
          {title}
        </h1>
      )}
      {action && (
        <div className="ml-auto flex shrink-0 items-center">{action}</div>
      )}
      {progress && (
        <Progress.Root
          value={progress.value}
          max={progress.max}
          aria-label="Steps done"
          getAriaValueText={() => `${progress.value} of ${progress.max} done`}
          className="absolute inset-x-0 bottom-0"
        >
          <Progress.Track className="h-0.5 overflow-hidden bg-border-primary">
            <Progress.Indicator className="h-full bg-background-postive transition-[width] duration-300 ease-out" />
          </Progress.Track>
        </Progress.Root>
      )}
    </header>
  );
}
