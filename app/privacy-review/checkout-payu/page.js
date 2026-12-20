import PayuReview from "../documents-payu/PayuReview";

// Checkout Web v1: the same screen as /privacy-review/documents-payu (Xpress), at its
// own URL so each product's flow can change on its own.
export default function Page() {
  return <PayuReview />;
}
