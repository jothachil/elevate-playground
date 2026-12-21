"use client";

import { IconAntennaBars5, IconBattery4, IconWifi } from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import { createContext, useContext, useRef } from "react";

/**
 * Dev-only phone frame around the whole prototype (mounted in app/layout.js).
 *
 * From `md` up the app renders inside an iPhone-sized device — bezel, dynamic
 * island, status bar and home indicator. Below `md` (a real phone) the frame
 * disappears and the app is full-screen as before.
 *
 * Layout inside the screen:
 *   status bar (md+) → <main> (scrolls; screens fill it with flex-1)
 *   portal layer     → popups (Toast, BottomSheet) portal here
 *
 * The screen has a transform, so `position: fixed` popups are positioned
 * against the phone screen rather than the browser window. Components that
 * portal must pass `usePortalContainer()` as their Portal `container`.
 *
 * Like the debug panel, this is scaffolding, not product UI, so it uses raw
 * zinc colours rather than semantic tokens — except the status bar, which
 * takes the screen's own background token so it blends into the page.
 */

/**
 * Status bar colour per route, so the bar blends into each screen's top.
 * First match wins. `match` is an exact path, or a prefix ending in "/*"
 * (e.g. "/design-system/*"). `background` is a bg-* token class; set
 * `content: "light"` for dark backgrounds so the time and icons turn white.
 * Routes not listed get the default white bar.
 */
export const statusBarByRoute = [
  { match: "/privacy-review/window", background: "bg-background-secondary" },
  {
    match: "/privacy-review/documents",
    background: "bg-background-secondary",
  },
  {
    match: "/privacy-review/documents-otp",
    background: "bg-background-secondary",
  },
  {
    match: "/privacy-review/documents-kfs-mitc",
    background: "bg-background-secondary",
  },
  {
    match: "/privacy-review/documents-kfs-otp",
    background: "bg-background-secondary",
  },
  {
    match: "/privacy-review/documents-user",
    background: "bg-background-secondary",
  },
  {
    match: "/privacy-review/documents-payu",
    background: "bg-background-secondary",
  },
  {
    match: "/privacy-review/documents-payu-sheet",
    background: "bg-background-secondary",
  },
  {
    match: "/privacy-review/checkout-payu",
    background: "bg-background-secondary",
  },
  {
    match: "/privacy-review/checkout-payu-sheet",
    background: "bg-background-secondary",
  },
  {
    match: "/privacy-review/checkout-payu-required",
    background: "bg-background-secondary",
  },
  {
    match: "/privacy-review/documents-payu-checkbox",
    background: "bg-background-secondary",
  },
  {
    match: "/privacy-review/documents-payu-scroll",
    background: "bg-background-secondary",
  },
  { match: "/onboarding/pan", background: "bg-background-secondary" },
  { match: "/onboarding/pan-sheet", background: "bg-background-secondary" },
];

const defaultStatusBar = { background: "bg-background-primary" };

/** The status bar style for a pathname, from `statusBarByRoute`. */
export function getStatusBar(pathname) {
  const entry = statusBarByRoute.find(({ match }) =>
    match.endsWith("/*")
      ? pathname === match.slice(0, -2) ||
        pathname.startsWith(match.slice(0, -1))
      : pathname === match,
  );
  return { ...defaultStatusBar, ...entry };
}

const PortalContainerContext = createContext(null);
const DesktopContext = createContext(false);

/** Ref to the in-phone portal layer, for a Base UI Portal's `container`. */
export function usePortalContainer() {
  return useContext(PortalContainerContext);
}

/** True on a desktop screen (/desktop/*), which has no device frame. */
export function useIsDesktop() {
  return useContext(DesktopContext);
}

export default function PhoneFrame({ children }) {
  const portalRef = useRef(null);
  const pathname = usePathname();
  const statusBar = getStatusBar(pathname);

  // Desktop screens (/desktop/*) fill the browser window: no device frame.
  if (pathname.startsWith("/desktop/")) {
    return (
      <DesktopContext.Provider value={true}>
        <PortalContainerContext.Provider value={portalRef}>
          {children}
          <div ref={portalRef} />
        </PortalContainerContext.Provider>
      </DesktopContext.Provider>
    );
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-zinc-100 md:py-6">
      {/* Bezel */}
      <div className="relative w-full md:w-auto md:rounded-[40px] md:bg-zinc-950 md:p-1 md:shadow-2xl md:ring-1 md:ring-zinc-700">
        {/* Screen */}
        <div className="relative flex h-dvh w-full transform-gpu flex-col overflow-hidden bg-white md:h-[min(844px,calc(100dvh-4.5rem))] md:w-[390px] md:rounded-[36px] md:[--safe-bottom:34px] md:[--safe-top:54px]">
          {/* Dynamic island */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-1/2 z-[70] hidden h-[34px] w-[120px] -translate-x-1/2 rounded-full bg-black md:block"
          />

          {/* Status bar */}
          <div
            aria-hidden="true"
            className={`hidden h-[54px] shrink-0 items-center justify-between px-8 pt-1 text-[15px] font-semibold transition-colors md:flex ${
              statusBar.background
            } ${statusBar.content === "light" ? "text-white" : "text-zinc-950"}`}
          >
            <span className="w-14 text-center">9:41</span>
            <span className="flex items-center gap-1.5">
              <IconAntennaBars5 size={18} stroke={2} />
              <IconWifi size={18} stroke={2} />
              <IconBattery4 size={22} stroke={1.75} />
            </span>
          </div>

          <PortalContainerContext.Provider value={portalRef}>
            <main className="relative flex min-h-0 w-full flex-1 flex-col overflow-y-auto">
              {children}
            </main>
            {/* Popups portal here — outside the scroller so they stay put. */}
            <div ref={portalRef} />
          </PortalContainerContext.Provider>

          {/* Home indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-1/2 z-[70] hidden h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-zinc-950 md:block"
          />
        </div>
      </div>
    </div>
  );
}
