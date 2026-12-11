import DocumentsReview from "../../../privacy-review/documents/DocumentsReview";

// Checkout Web, desktop — KFS and MITC (PDFs, slide to accept) in the
// desktop shell. Mobile version: /privacy-review/documents-kfs-mitc.
export default function Page() {
  return <DocumentsReview desktop backHref="/" />;
}
