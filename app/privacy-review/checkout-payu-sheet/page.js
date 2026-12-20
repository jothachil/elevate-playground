import PayuReview from "../documents-payu/PayuReview";

// Checkout Web v2: the same screen as /privacy-review/documents-payu-sheet (Xpress), at its
// own URL so each product's flow can change on its own.
export default function Page() {
  return <PayuReview consentsInSheet />;
}
