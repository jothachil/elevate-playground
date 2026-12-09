"use client";

import { Avatar } from "@base-ui/react/avatar";
import { Button as BaseButton } from "@base-ui/react/button";
import { IconChevronRight, IconPencil } from "@tabler/icons-react";
import { useState } from "react";
import BottomSheet from "../../components/BottomSheet";
import Button from "../../components/Button";
import { toast } from "../../components/Toast";

// Sample KYC profile (made up) for the documents + OTP screen's user card.
const user = {
  name: "Mr Aarav Sharma",
  initials: "AS",
  ckyc: "••••4127",
  dob: "14 Mar 1996",
  gender: "Male",
  aadhaar: "XXXX 5208",
  pan: "ABCPS1234K",
  addresses: [
    {
      id: "permanent",
      label: "Permanent address",
      value:
        "12, 4th Main, Indiranagar 2nd Stage, Bengaluru, Karnataka, IN, 560038",
    },
    {
      id: "communication",
      label: "Communication address",
      value:
        "Flat 302, Lakeview Residency, Sector 21, Gurugram, Haryana, 122016",
    },
  ],
};

function UserAvatar({ size = "size-10", className = "" }) {
  return (
    <Avatar.Root
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-background-light-brand align-middle select-none ${size} ${className}`}
    >
      <Avatar.Fallback className="text-xs/5 font-bold text-content-brand">
        {user.initials}
      </Avatar.Fallback>
    </Avatar.Root>
  );
}

function Field({ label, value }) {
  return (
    <div className="flex flex-col">
      <dt className="text-[10px] leading-4 font-medium tracking-[1px] text-content-secondary uppercase">
        {label}
      </dt>
      <dd className="text-xs/5 font-semibold text-content-primary tabular-nums">
        {value}
      </dd>
    </div>
  );
}

/** KYC details and addresses, opened from the user card. */
function UserDetailsSheet({ open, onOpenChange }) {
  const edit = (label) =>
    toast.add({
      title: `Editing the ${label.toLowerCase()} isn’t part of this prototype`,
    });

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      title="Your details"
      description="Please make sure all your information is correct"
      titleSize="lg"
      surface="secondary"
    >
      <div className="flex flex-col gap-3 pb-[var(--safe-bottom)]">
        {/* KYC card: identity row, then the three IDs in one line */}
        <div className="flex flex-col rounded-2xl border border-border-primary bg-background-primary">
          <div className="flex items-center gap-3 p-4">
            <UserAvatar />
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm/6 font-bold text-content-primary">
                {user.name}
              </span>
              <span className="text-xss/4 text-content-secondary tabular-nums">
                {user.gender} · Born {user.dob}
              </span>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-3 border-t border-border-primary px-4 py-3">
            <Field label="CKYC" value={user.ckyc} />
            <Field label="Aadhaar" value={user.aadhaar} />
            <Field label="PAN" value={user.pan} />
          </dl>
        </div>

        {/* Addresses */}
        {user.addresses.map((a) => (
          <section
            key={a.id}
            aria-labelledby={`${a.id}-label`}
            className="flex flex-col gap-1 rounded-2xl border border-border-primary bg-background-primary p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h3
                id={`${a.id}-label`}
                className="text-xs/5 font-semibold text-content-primary"
              >
                {a.label}
              </h3>
              <BaseButton
                aria-label={`Edit ${a.label.toLowerCase()}`}
                onClick={() => edit(a.label)}
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border-primary text-content-brand outline-none transition-colors hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
              >
                <IconPencil size={16} stroke={2} aria-hidden="true" />
              </BaseButton>
            </div>
            <p className="text-xs/5 text-content-secondary">{a.value}</p>
          </section>
        ))}

        <Button onClick={() => onOpenChange(false)} className="mt-2">
          Looks good
        </Button>
      </div>
    </BottomSheet>
  );
}

/** Who is giving this consent: the user's KYC name and ID. The full KYC
 * details and addresses open in a bottom sheet. */
export default function UserSummary() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border-primary bg-background-primary p-4">
      <UserAvatar />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm/6 font-bold text-content-primary">
          {user.name}
        </span>
        <span className="flex items-center justify-between gap-2">
          <span className="truncate text-xss/4 text-content-secondary tabular-nums">
            PAN {user.pan}
          </span>
          <BaseButton
            onClick={() => setOpen(true)}
            className="-my-1 flex shrink-0 cursor-pointer items-center gap-0.5 rounded py-1 text-xss/4 font-semibold text-content-brand outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-selected"
          >
            View details
            <IconChevronRight size={14} stroke={2.5} aria-hidden="true" />
          </BaseButton>
        </span>
      </div>

      <UserDetailsSheet open={open} onOpenChange={setOpen} />
    </div>
  );
}
