"use client";

import { IconFileText } from "@tabler/icons-react";
import DocumentsOtpReview, {
  UTILISATION_ADVICE,
} from "../documents-otp/DocumentsOtpReview";

// Variant — no order card; KFS first, then the loan agreement, then the
// OTP card, which stays locked until both documents are accepted.

const KFS = {
  ...UTILISATION_ADVICE,
  id: "kfs",
  title: "KFS",
  subtitle: "Key facts statement",
  pdf: "/pdf/kfs-redacted.pdf",
};

// Prototype only: there is no loan agreement PDF yet, so it shows the
// redacted MITC as a stand-in.
const LOAN_AGREEMENT = {
  ...UTILISATION_ADVICE,
  id: "loan-agreement",
  title: "Loan agreement",
  subtitle: "The terms of your credit line",
  icon: IconFileText,
  pdf: "/pdf/mitc-redacted.pdf",
};

export default function Page() {
  return (
    <DocumentsOtpReview summary="none" documents={[KFS, LOAN_AGREEMENT]} />
  );
}
