"use client";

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
 * Sticks to the top of the mobile frame.
 */
export default function NavBar({
  title,
  backHref,
  background = "bg-background-primary",
  action,
  showBack = true,
}) {
  const router = useRouter();

  const backClassName =
    "-m-2 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg p-2 text-content-primary outline-none transition-colors hover:bg-background-pressed-secondary-button focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected";

  return (
    <header
      className={`sticky top-0 z-10 flex items-center gap-4 ${background} px-5 py-4 ${
        title ? "border-b border-border-primary" : ""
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
    </header>
  );
}
