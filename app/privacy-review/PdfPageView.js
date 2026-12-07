"use client";

import { ScrollArea } from "@base-ui/react/scroll-area";
import { IconAlertCircle } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

// react-pdf needs the pdf.js worker set in the same module that renders it.
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

// Page width as a share of the window. Below 1 the page sits centred on a
// grey backdrop with space either side; above 1 it zooms in and pans.
const DEFAULT_ZOOM = 0.88;

const scrollbar =
  "m-1 flex justify-center rounded-full opacity-0 transition-opacity data-hovering:opacity-100 data-scrolling:opacity-100 data-[orientation=vertical]:w-1 data-[orientation=horizontal]:h-1";

/**
 * Renders one page of a PDF at `zoom` × the container's width (default 0.88), scrolling
 * inside it (vertically, and horizontally for the zoomed-off edges). The document loads once; changing `page` swaps the
 * page without reloading.
 *
 * Browser-only (pdf.js needs the DOM): import it with
 *   dynamic(() => import("./PdfPageView"), { ssr: false })
 *
 *   <PdfPageView file="/pdf/kfs.pdf" page={0} onLoad={(n) => setPages(n)} />
 *
 * `page` is 0-based. `onLoad` receives the page count once the PDF loads.
 */
export default function PdfPageView({
  file,
  page,
  onLoad,
  title,
  zoom = DEFAULT_ZOOM,
}) {
  const wrapRef = useRef(null);
  const viewportRef = useRef(null);
  const [width, setWidth] = useState(0);

  // Open each page centred horizontally, since the zoom crops both sides.
  const centre = () => {
    const vp = viewportRef.current;
    if (vp) vp.scrollLeft = (vp.scrollWidth - vp.clientWidth) / 2;
  };

  // Track the container width so the page always fills it.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) =>
      setWidth(Math.floor(entry.contentRect.width)),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const loading = (
    <div className="flex h-full items-center justify-center">
      <span className="size-6 animate-spin rounded-full border-2 border-border-primary border-t-content-brand" />
    </div>
  );

  return (
    <div ref={wrapRef} className="h-full w-full">
      <Document
        file={file}
        onLoadSuccess={({ numPages }) => onLoad?.(numPages)}
        loading={loading}
        error={
          <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
            <IconAlertCircle
              size={24}
              aria-hidden="true"
              className="text-content-negative"
            />
            <p className="text-xss/4 text-content-secondary">
              Couldn’t load this document. Try again in a moment.
            </p>
          </div>
        }
        className="h-full"
      >
        <ScrollArea.Root key={page} className="relative h-full">
          <ScrollArea.Viewport
            ref={viewportRef}
            className="h-full overscroll-contain bg-background-secondary outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-selected"
          >
            {width > 0 && (
              <div
                role="img"
                aria-label={`${title ?? "Document"}, page ${page + 1}`}
                className="flex w-max min-w-full justify-center"
              >
                <Page
                  pageNumber={page + 1}
                  width={Math.round(width * zoom)}
                  loading={loading}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                  onRenderSuccess={centre}
                  className="mb-16 shadow-sm"
                />
              </div>
            )}
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation="vertical" className={scrollbar}>
            <ScrollArea.Thumb className="w-full rounded-full bg-content-tertiary" />
          </ScrollArea.Scrollbar>
          <ScrollArea.Scrollbar orientation="horizontal" className={scrollbar}>
            <ScrollArea.Thumb className="h-full rounded-full bg-content-tertiary" />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </Document>
    </div>
  );
}
