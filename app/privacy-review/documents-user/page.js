"use client";

import { IconFileInvoice, IconFileText } from "@tabler/icons-react";
import DocumentsReview from "../documents/DocumentsReview";
import UserSummary from "./UserSummary";

// Variant — user card + two documents. The user's KYC card sits on top
// (details and addresses in a bottom sheet); below, the MITC and
// the KFS, each read and accepted with slide-to-accept.

const documents = [
  {
    id: "mitc",
    title: "MITC",
    subtitle: "Most important terms & conditions",
    icon: IconFileText,
    pdf: "/pdf/mitc-redacted.pdf",
  },
  {
    id: "kfs",
    title: "KFS",
    subtitle: "Key facts statement",
    icon: IconFileInvoice,
    pdf: "/pdf/kfs-redacted.pdf",
  },
];

export default function Page() {
  return (
    <DocumentsReview
      documents={documents}
      top={<UserSummary />}
      showBack={false}
    />
  );
}
