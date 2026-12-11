"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Drawer } from "@base-ui/react/drawer";
import { IconX } from "@tabler/icons-react";
import { useIsDesktop, usePortalContainer } from "./PhoneFrame";

/**
 * Bottom sheet — a drawer pinned to the bottom that swipes down to dismiss.
 *
 * Controlled:
 *   <BottomSheet open={open} onOpenChange={setOpen} title="Title">
 *     …body…
 *   </BottomSheet>
 *
 * Or with a trigger (uncontrolled):
 *   <BottomSheet trigger={<Button>Open</Button>} title="Title">…</BottomSheet>
 *
 * `title` is required for accessibility; pass `titleHidden` to keep it visually
 * hidden (the Figma sheet is a bare body slot). `description` is optional.
 * `surface="secondary"` gives the sheet a grey background, for sheets that
 * hold white cards. `titleSize="lg"` uses the 24/32 sheet heading.
 *
 * On a desktop screen (/desktop/*) the same sheet opens as a centred modal
 * dialog with a close button instead.
 */
export default function BottomSheet({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  titleHidden = false,
  surface = "primary",
  titleSize = "md",
  children,
}) {
  const container = usePortalContainer();
  const desktop = useIsDesktop();

  const titleClass = titleHidden
    ? "sr-only"
    : titleSize === "lg"
      ? "text-[24px] leading-8 font-bold text-content-primary"
      : "text-[18px] leading-6 font-bold text-content-primary";
  const surfaceClass =
    surface === "secondary"
      ? "bg-background-secondary"
      : "bg-background-primary";

  if (desktop) {
    return (
      <Dialog.Root open={open} onOpenChange={onOpenChange}>
        {trigger && <Dialog.Trigger render={trigger} />}
        <Dialog.Portal container={container}>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-background-overlay transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <Dialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <Dialog.Popup className="relative w-full max-w-[480px] outline-none transition-[opacity,transform] duration-200 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
              {/* Close sits outside the panel, above its top-right corner. */}
              <Dialog.Close
                aria-label="Close"
                className="absolute -top-12 right-0 inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-background-primary text-content-primary shadow-md outline-none transition-colors hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
              >
                <IconX size={18} stroke={2} aria-hidden="true" />
              </Dialog.Close>
              <div
                className={`flex max-h-[80vh] flex-col overflow-y-auto rounded-2xl shadow-xl ${surfaceClass}`}
              >
                <Dialog.Title className={`px-6 pt-6 ${titleClass}`}>
                  {title}
                </Dialog.Title>
                {description && (
                  <Dialog.Description className="px-6 pt-1 text-xs text-content-secondary">
                    {description}
                  </Dialog.Description>
                )}
                <div className="p-6">{children}</div>
              </div>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
    );
  }

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} swipeDirection="down">
      {trigger && <Drawer.Trigger render={trigger} />}
      <Drawer.Portal container={container}>
        <Drawer.Backdrop className="fixed inset-0 z-50 bg-background-overlay transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
          <Drawer.Popup className="flex w-full max-w-[400px] flex-col outline-none [transform:translateY(var(--drawer-swipe-movement-y))] transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:[transform:translateY(100%)] data-starting-style:[transform:translateY(100%)] data-swiping:select-none data-swiping:duration-0">
            {/* Dragger — decorative grip on the scrim above the white sheet.
                The popup is swipe-to-dismiss by default. */}
            <div className="flex h-12 w-full shrink-0 items-end justify-center pb-2">
              <span className="h-1 w-11 rounded-full bg-white/70" />
            </div>

            <Drawer.Content
              className={`flex max-h-[80vh] flex-col overflow-y-auto rounded-t-2xl ${
                surface === "secondary"
                  ? "bg-background-secondary"
                  : "bg-background-primary"
              }`}
            >
              <Drawer.Title
                className={
                  titleHidden
                    ? "sr-only"
                    : titleSize === "lg"
                      ? "px-5 pt-5 text-[24px] leading-8 font-bold text-content-primary"
                      : "px-5 pt-5 text-[18px] leading-6 font-bold text-content-primary"
                }
              >
                {title}
              </Drawer.Title>
              {description && (
                <Drawer.Description className="px-5 pt-1 text-xs text-content-secondary">
                  {description}
                </Drawer.Description>
              )}
              <div className="p-5">{children}</div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
