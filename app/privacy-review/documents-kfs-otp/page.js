"use client";

import { IconFileText, IconUmbrella } from "@tabler/icons-react";
import {
  insuranceTermsSections,
  insuranceTermsTitle,
  insuranceTermsUrl,
  payuTermsSections,
  payuTermsTitle,
  payuTermsUrl,
} from "../../content/payuFinance";
import DocumentsOtpReview, {
  UTILISATION_ADVICE,
} from "../documents-otp/DocumentsOtpReview";

// Variant — no order card. The PayU Finance T&C and the insurance T&C (read
// a section at a time), then the KFS and the loan agreement (PDFs), then
// the OTP card, which stays locked until all four are accepted.

const PAYU_TERMS = {
  id: "payu-terms",
  name: "T&C",
  title: "Terms & Conditions",
  subtitle: "PayU Finance",
  previewTitle: payuTermsTitle,
  sections: payuTermsSections,
  icon: IconFileText,
  href: payuTermsUrl,
};

const INSURANCE_TERMS = {
  id: "insurance-terms",
  name: "insurance T&C",
  title: "Insurance T&C",
  subtitle: "Cover on your credit line",
  previewTitle: insuranceTermsTitle,
  sections: insuranceTermsSections,
  icon: IconUmbrella,
  href: insuranceTermsUrl,
};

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
    <DocumentsOtpReview
      summary="none"
      footer={false}
      documents={[PAYU_TERMS, INSURANCE_TERMS, KFS, LOAN_AGREEMENT]}
    />
  );
}
