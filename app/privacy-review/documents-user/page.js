"use client";

import { IconFileInvoice, IconFileText } from "@tabler/icons-react";
import { useState } from "react";
import DocumentsReview from "../documents/DocumentsReview";
import FatherNameCard from "./FatherNameCard";
import UserSummary from "./UserSummary";

// Variant — user card + father's name + two documents. The user's KYC card
// sits on top (details and addresses in a bottom sheet); below, a card to
// fill in the father's name (like the PAN card on /onboarding/pan), then the
// MITC and the KFS, each read and accepted with slide-to-accept. The
// documents unlock once the name is confirmed.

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
  const [fatherName, setFatherName] = useState("");
  const [savedName, setSavedName] = useState("");

  const lead = {
    id: "father-name",
    done: Boolean(savedName),
    hint: "Add your father’s name first",
    onReset: () => {
      setFatherName("");
      setSavedName("");
    },
    render: (onDone) => (
      <FatherNameCard
        key="father-name"
        value={fatherName}
        onChange={setFatherName}
        saved={savedName}
        onSave={(name) => {
          const first = !savedName;
          setFatherName(name);
          setSavedName(name);
          if (first) onDone();
        }}
      />
    ),
  };

  return (
    <DocumentsReview
      documents={documents}
      top={<UserSummary />}
      showBack={false}
      lead={lead}
    />
  );
}
