import PayuReview from "../documents-payu/PayuReview";

// Checkout Web v3: like v1 (/privacy-review/checkout-payu), but the PayU data
// consent in the bottom sheet is mandatory. The DND one stays optional.
export default function Page() {
  return <PayuReview dataConsentRequired />;
}
