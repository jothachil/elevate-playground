import DocumentsOtpReview from "../documents-otp/DocumentsOtpReview";

// Variant — documents + OTP without the order card at the top.
export default function Page() {
  return <DocumentsOtpReview summary="none" />;
}
