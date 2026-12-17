import PayuReview from "../documents-payu/PayuReview";

// Same as /privacy-review/documents-payu, with an "I accept" checkbox in
// each card instead of the slide-to-accept.
export default function Page() {
  return <PayuReview acceptWith="checkbox" />;
}
