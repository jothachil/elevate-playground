import PayuReview from "../documents-payu/PayuReview";

// v2 of /privacy-review/documents-payu: only the Privacy Policy is a slider
// card; the user consents and the CIBIL & Experian terms are checkboxes in
// the bottom sheet that opens once it's accepted.
export default function Page() {
  return <PayuReview consentsInSheet />;
}
