"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { Switch } from "@base-ui/react/switch";
import { Tabs } from "@base-ui/react/tabs";
import { IconChevronRight, IconFolder } from "@tabler/icons-react";
import { useAtom } from "jotai";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { debugFlags } from "../state/debugFlags";

// Register each screen of your prototype here so you can jump straight to it.
// Pages are grouped by the product surface they belong to.
const homePage = { name: "Home", path: "/" };

const debugSections = [
  {
    title: "LP",
    pages: [
      { name: "Mobile number", path: "/onboarding" },
      {
        name: "v1 · PAN + privacy policy + user consents + bureau T&C",
        path: "/onboarding/pan",
      },
      {
        name: "v2 · PAN + privacy policy, consents + bureau T&C in a sheet",
        path: "/onboarding/pan-sheet",
      },
      { name: "KFS + MITC", path: "/privacy-review/documents" },
    ],
  },
  {
    title: "Checkout Web",
    pages: [
      {
        name: "v1 · Privacy policy + consents + bureau T&C + declarations",
        path: "/privacy-review/checkout-payu",
      },
      {
        name: "v2 · Privacy policy, consents + bureau T&C in a sheet",
        path: "/privacy-review/checkout-payu-sheet",
      },
      {
        name: "v3 · Same as v1, PayU data consent is mandatory",
        path: "/privacy-review/checkout-payu-required",
      },
      {
        name: "KFS + MITC",
        path: "/privacy-review/documents-kfs-mitc",
      },
      {
        name: "Order + utilisation advice + OTP",
        path: "/privacy-review/documents-otp",
      },
      { name: "Desktop · KFS + MITC", path: "/desktop/checkout/kfs-mitc" },
      {
        name: "Desktop · Order + utilisation advice + OTP",
        path: "/desktop/checkout/documents-otp",
      },
    ],
  },
  {
    title: "Meesho",
    pages: [
      {
        name: "KYC details + father’s name + MITC + KFS",
        path: "/privacy-review/documents-user",
      },
    ],
  },
  {
    title: "Xpress",
    pages: [
      {
        name: "v1 · Privacy policy + consents + bureau T&C + declarations",
        path: "/privacy-review/documents-payu",
      },
      {
        name: "v2 · Privacy policy, consents + bureau T&C in a sheet",
        path: "/privacy-review/documents-payu-sheet",
      },
      {
        name: "T&C + insurance + KFS + loan agreement + OTP",
        path: "/privacy-review/documents-kfs-otp",
      },
      {
        name: "Privacy policy + consents + bureau T&C in one scroll",
        path: "/privacy-review/documents-payu-scroll",
      },
    ],
  },
  {
    // Older variants, kept for reference. Folded away by default.
    title: "Archive",
    collapsible: true,
    pages: [
      { name: "Verify OTP", path: "/onboarding/otp" },
      {
        name: "Mobile number + slide through privacy policy",
        path: "/onboarding/slide",
      },
      {
        name: "Mobile number + consent sheet",
        path: "/onboarding/consent-sheet",
      },
      {
        name: "Mobile number + T&C and privacy sliders",
        path: "/onboarding/two-sliders",
      },
      { name: "Privacy policy in a window", path: "/privacy-review/window" },
      {
        name: "Privacy policy + consents + bureau T&C with checkboxes",
        path: "/privacy-review/documents-payu-checkbox",
      },
    ],
  },
];

function DebugPageLink({ name, path, active }) {
  return (
    <Link
      href={path}
      title={path}
      aria-current={active ? "page" : undefined}
      className={`grid grid-cols-[1fr_52px] items-center gap-2 rounded-lg border px-2 py-2 text-[11px] leading-4 transition-colors ${
        active
          ? "border-zinc-950 bg-zinc-950 text-white"
          : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
      }`}
    >
      <span className="truncate font-semibold">{name}</span>
      <span
        className={`text-right font-mono uppercase ${
          active ? "text-white/70" : "text-zinc-400"
        }`}
      >
        {active ? "live" : "idle"}
      </span>
    </Link>
  );
}

/** A section folded behind its heading, like a folder. Opens when the
 * current page is inside it, and otherwise stays as you left it. */
function ArchiveSection({ section, pathname }) {
  const hasActive = section.pages.some((p) => p.path === pathname);
  const [open, setOpen] = useState(hasActive);
  const [prevActive, setPrevActive] = useState(hasActive);
  if (hasActive !== prevActive) {
    setPrevActive(hasActive);
    if (hasActive) setOpen(true);
  }

  return (
    <Collapsible.Root
      open={open}
      onOpenChange={setOpen}
      render={(props) => <section {...props} aria-label={section.title} />}
      className="flex flex-col gap-1"
    >
      <Collapsible.Trigger className="group flex cursor-pointer items-center gap-1.5 rounded px-1 text-left text-[10px] leading-4 font-bold tracking-wider text-zinc-500 uppercase outline-none hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-zinc-950">
        <IconChevronRight
          size={12}
          stroke={2.5}
          aria-hidden="true"
          className="transition-transform duration-150 group-data-panel-open:rotate-90"
        />
        <IconFolder size={12} stroke={2.5} aria-hidden="true" />
        {section.title}
        <span className="font-mono font-normal text-zinc-400">
          {section.pages.length}
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel className="flex flex-col gap-1">
        {section.pages.map((page) => (
          <DebugPageLink
            key={page.path}
            {...page}
            active={pathname === page.path}
          />
        ))}
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

const tabClassName =
  "relative z-10 flex h-8 flex-1 cursor-pointer items-center justify-center rounded-lg px-2 text-[11px] leading-4 font-semibold text-zinc-500 outline-none transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-zinc-950 data-active:text-zinc-950";

const panelClassName =
  "mt-3 outline-none focus-visible:outline-2 focus-visible:outline-zinc-950 [[hidden]]:hidden";

function DebugFlagSwitch({ flag }) {
  const [checked, setChecked] = useAtom(flag.atom);

  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-2 rounded-lg border border-zinc-200 bg-white px-2 py-2">
      <span className="truncate text-[11px] leading-4 font-semibold text-zinc-700">
        {flag.label}
      </span>
      <Switch.Root
        aria-label={flag.label}
        checked={checked}
        onCheckedChange={(nextChecked) => setChecked(nextChecked)}
        className="flex h-5 w-9 shrink-0 cursor-pointer rounded-full border border-zinc-300 bg-zinc-100 p-0.5 transition-colors duration-150 ease-[ease] data-checked:border-zinc-950 data-checked:bg-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
      >
        <Switch.Thumb className="size-3.5 rounded-full bg-white shadow-sm transition-[translate] duration-150 ease-[ease] data-checked:translate-x-4" />
      </Switch.Root>
    </div>
  );
}

export default function DebugNavigationSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [visible, setVisible] = useState(true);
  const [activeTab, setActiveTab] = useState("pages");

  const handleResetFlow = () => {
    setActiveTab("pages");
    router.push("/");
  };

  return (
    <>
      {!visible && (
        <button
          type="button"
          onClick={() => setVisible(true)}
          className="fixed bottom-4 left-4 z-40 hidden cursor-pointer rounded-full border border-zinc-900/10 bg-zinc-950 px-4 py-3 text-[12px] font-bold tracking-wide text-white shadow-[0_12px_36px_rgba(0,0,0,0.24)] transition-transform hover:-translate-y-0.5 md:block"
        >
          Debug
        </button>
      )}

      {visible && (
        <aside className="fixed top-4 bottom-4 left-4 z-40 hidden w-[300px] flex-col rounded-2xl border border-zinc-200 bg-white p-3 text-zinc-950 shadow-lg md:flex">
          <div className="-mx-3 flex items-center justify-between border-b border-zinc-100 px-3 pb-3">
            <div>
              <h2 className="mt-0.5 text-[13px] leading-4 font-bold">
                Debug panel
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="cursor-pointer rounded-lg border border-zinc-200 px-2 py-1 text-[11px] leading-4 font-semibold text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
            >
              Hide
            </button>
          </div>

          <Tabs.Root
            value={activeTab}
            onValueChange={setActiveTab}
            className="flex min-h-0 flex-1 flex-col"
          >
            <Tabs.List className="relative isolate mt-3 flex rounded-xl border border-zinc-200 bg-zinc-50 p-1">
              <Tabs.Tab className={tabClassName} value="pages">
                pages
              </Tabs.Tab>
              <Tabs.Tab className={tabClassName} value="flags">
                flags
              </Tabs.Tab>
              <Tabs.Indicator className="absolute top-1 left-0 z-0 h-8 w-(--active-tab-width) translate-x-(--active-tab-left) rounded-lg border border-zinc-200 bg-white shadow-sm transition-[translate,width] duration-150 ease-in-out" />
            </Tabs.List>

            <Tabs.Panel
              value="pages"
              className={`${panelClassName} min-h-0 flex-1 overflow-y-auto`}
            >
              <nav className="flex flex-col gap-4" aria-label="Debug pages">
                <DebugPageLink
                  {...homePage}
                  active={pathname === homePage.path}
                />
                {debugSections.map((section) =>
                  section.collapsible ? (
                    <ArchiveSection
                      key={section.title}
                      section={section}
                      pathname={pathname}
                    />
                  ) : (
                    <section
                      key={section.title}
                      aria-label={section.title}
                      className="flex flex-col gap-1"
                    >
                      <h3 className="px-1 text-[10px] leading-4 font-bold tracking-wider text-zinc-500 uppercase">
                        {section.title}
                      </h3>
                      {section.pages.map((page) => (
                        <DebugPageLink
                          key={page.path}
                          {...page}
                          active={pathname === page.path}
                        />
                      ))}
                    </section>
                  ),
                )}
              </nav>
            </Tabs.Panel>

            <Tabs.Panel value="flags" className={panelClassName}>
              <div className="flex flex-col gap-1">
                {debugFlags.map((flag) => (
                  <DebugFlagSwitch key={flag.id} flag={flag} />
                ))}
              </div>
            </Tabs.Panel>
          </Tabs.Root>

          <div className="-mx-3 mt-3 grid grid-cols-2 gap-2 border-t border-zinc-100 px-3 pt-3">
            <Link
              href="/design-system"
              aria-current={pathname === "/design-system" ? "page" : undefined}
              className={`rounded-lg border px-3 py-2 text-center text-[11px] leading-4 font-semibold transition-colors ${
                pathname === "/design-system"
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950"
              }`}
            >
              Design system
            </Link>
            <button
              type="button"
              onClick={handleResetFlow}
              className="cursor-pointer rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-[11px] leading-4 font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950"
            >
              Reset flow
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
