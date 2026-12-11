import DocumentsOtpReview from "../../../privacy-review/documents-otp/DocumentsOtpReview";

// Checkout Web, desktop — the order card, the utilisation advice and the OTP
// card in the desktop shell. Mobile version: /privacy-review/documents-otp.
export default function Page() {
  return <DocumentsOtpReview desktop backHref="/" />;
}
