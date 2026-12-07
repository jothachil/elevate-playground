"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Dialog } from "@base-ui/react/dialog";
import {
  IconChevronLeft,
  IconChevronRight,
  IconDownload,
  IconX,
} from "@tabler/icons-react";
import dynamic from "next/dynamic";
import { usePortalContainer } from "../components/PhoneFrame";

// pdf.js needs the browser, so the viewer skips server rendering.
const PdfPageView = dynamic(() => import("./PdfPageView"), { ssr: false });

export const iconButton =
  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-primary bg-background-primary text-content-primary shadow-sm outline-none transition-colors hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected data-disabled:cursor-not-allowed data-disabled:text-content-tertiary data-disabled:shadow-none";

/** Download link styled as an icon button (Base UI Button rendered as <a>). */
export function DownloadButton({ href, title, className = iconButton }) {
  return (
    <BaseButton
      nativeButton={false}
      render={(props) => <a {...props} href={href} download />}
      aria-label={`Download ${title}`}
      className={className}
    >
      <IconDownload size={18} stroke={2} aria-hidden="true" />
    </BaseButton>
  );
}

/**
 * Full-screen reader for a PDF document, opened from the documents preview.
 * Shows the current page larger, with download and page controls. The page
 * is controlled by the parent so the preview and this view stay in sync.
 */
export default function DocumentFullscreen({
  open,
  onOpenChange,
  file,
  title,
  page,
  pages,
  onPageChange,
}) {
  const container = usePortalContainer();

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal container={container}>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-background-overlay transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-0 z-50 flex flex-col bg-background-primary outline-none transition-[opacity,transform] duration-200 ease-out data-ending-style:translate-y-4 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0">
          <header className="flex items-center gap-3 border-b border-border-primary px-4 pt-[max(0.75rem,var(--safe-top))] pb-3">
            <Dialog.Close aria-label="Close" className={iconButton}>
              <IconX size={18} stroke={2} aria-hidden="true" />
            </Dialog.Close>
            <div className="flex min-w-0 flex-1 flex-col">
              <Dialog.Title className="truncate text-sm/6 font-bold text-content-primary">
                {title}
              </Dialog.Title>
              <p className="text-xss/4 text-content-secondary tabular-nums">
                {pages ? `Page ${page + 1} of ${pages}` : "Loading…"}
              </p>
            </div>
            {file && <DownloadButton href={file} title={title} />}
          </header>

          <div className="min-h-0 flex-1">
            {file && (
              <PdfPageView file={file} page={page} title={title} zoom={0.94} />
            )}
          </div>

          <footer className="flex items-center justify-center gap-2 border-t border-border-primary px-4 pt-3 pb-[max(0.75rem,var(--safe-bottom))]">
            <BaseButton
              aria-label="Previous page"
              disabled={page === 0 || !pages}
              onClick={() => onPageChange(page - 1)}
              className={iconButton}
            >
              <IconChevronLeft size={18} stroke={2} />
            </BaseButton>
            <span className="min-w-14 text-center text-xss/4 font-semibold text-content-primary tabular-nums">
              {pages ? `${page + 1}/${pages}` : "–"}
            </span>
            <BaseButton
              aria-label="Next page"
              disabled={!pages || page >= pages - 1}
              onClick={() => onPageChange(page + 1)}
              className={iconButton}
            >
              <IconChevronRight size={18} stroke={2} />
            </BaseButton>
          </footer>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
