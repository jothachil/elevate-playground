"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { IconRefresh } from "@tabler/icons-react";

/**
 * Nav bar action for multi-step screens: a "done/total" pill, plus a reset
 * button once anything is done.
 *
 *   <NavBar action={<NavProgress done={2} total={5} onReset={reset} />} />
 */
export default function NavProgress({ done, total, onReset }) {
  return (
    <div className="flex items-center gap-3">
      <span className="rounded-full bg-background-primary px-2.5 py-1 text-xss/4 font-semibold text-content-primary tabular-nums">
        <span aria-hidden="true">
          {done}/{total}
        </span>
        <span className="sr-only">
          {done} of {total} done
        </span>
      </span>
      {done > 0 && onReset && (
        <BaseButton
          aria-label="Reset"
          onClick={onReset}
          className="-m-2 inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-content-primary outline-none transition-colors hover:bg-background-pressed-secondary-button focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
        >
          <IconRefresh size={22} stroke={2} aria-hidden="true" />
        </BaseButton>
      )}
    </div>
  );
}
