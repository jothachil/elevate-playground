"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Progress } from "@base-ui/react/progress";
import { IconChevronLeft } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

/**
 * Desktop checkout page layout, after Figma "Desktop Autopay" (Checkout
 * Finance 22160:6674): a white LazyPay header, a plain grey page, and a
 * centred column with Back, a segmented step bar, a title and the content.
 *
 *   <DesktopShell backHref="/x" title="Review and confirm" subtitle="…"
 *     progress={{ value: 1, max: 3 }} action={…}>
 *     …cards…
 *   </DesktopShell>
 *
 * Desktop routes live under /desktop/*, which PhoneFrame renders without
 * the device frame.
 */
export default function DesktopShell({
  backHref,
  title,
  subtitle,
  progress,
  action,
  children,
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-background-secondary">
      <header className="flex h-[82px] shrink-0 flex-col justify-center bg-background-primary px-6 shadow-[0_1px_1px_rgba(9,30,66,0.25),0_0_1px_1px_rgba(9,30,66,0.13)]">
        <Image
          src="/desktop/lazypay-logo.svg"
          alt="LazyPay"
          width={165}
          height={22}
          priority
        />
        <p className="mt-1 flex items-center gap-1 text-[10px] leading-5 text-content-primary">
          Application for LazyPlus, a credit facility sanctioned by
          <Image
            src="/desktop/payu-mark.svg"
            alt="PayU"
            width={27}
            height={15}
          />
          <Image
            src="/desktop/payu-finance.svg"
            alt="Finance"
            width={26}
            height={5}
          />
        </p>
      </header>

      <div className="relative flex-1">
        <main className="relative mx-auto w-full max-w-[620px] px-10 pt-14 pb-16">
          <div className="mb-3 flex items-center justify-between gap-3">
            <BaseButton
              nativeButton={false}
              render={(props) => <Link {...props} href={backHref} />}
              className="inline-flex h-9 cursor-pointer items-center gap-0.5 rounded-lg border border-border-primary bg-background-primary px-3 text-[14px] leading-5 font-bold text-content-primary outline-none transition-colors hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
            >
              <IconChevronLeft size={16} stroke={2.5} aria-hidden="true" />
              Back
            </BaseButton>
            {action}
          </div>

          {/* The rest sits in one white container on the grey page. */}
          <div className="flex flex-col gap-3 rounded-2xl border border-border-primary bg-background-primary p-6 shadow-sm">
            {progress && (
              <Progress.Root
                value={progress.value}
                max={progress.max}
                aria-label="Steps done"
                getAriaValueText={() =>
                  `${progress.value} of ${progress.max} done`
                }
                className="flex gap-1 py-1"
              >
                {Array.from({ length: progress.max }, (_, i) => (
                  <span
                    // biome-ignore lint/suspicious/noArrayIndexKey: fixed segments, never reordered
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                      i < progress.value
                        ? "bg-background-brand"
                        : "bg-border-primary"
                    }`}
                  />
                ))}
              </Progress.Root>
            )}

            <div className="flex flex-col">
              <h1 className="text-[20px] leading-7 font-bold text-content-primary">
                {title}
              </h1>
              {subtitle && (
                <p className="text-[14px] leading-5 text-content-secondary">
                  {subtitle}
                </p>
              )}
            </div>

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
