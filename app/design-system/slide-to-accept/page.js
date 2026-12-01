"use client";

import { useState } from "react";
import SlideToAccept from "../../components/SlideToAccept";
import SectionShell from "../SectionShell";

export default function SlideToAcceptSection() {
  const [position, setPosition] = useState(0);
  const [accepted, setAccepted] = useState(false);

  return (
    <SectionShell
      title="Slide to accept"
      description="Each position is a page; releasing at the end accepts"
    >
      <div className="flex flex-col gap-4">
        <SlideToAccept
          steps={5}
          value={position}
          onValueChange={setPosition}
          accepted={accepted}
          onAccept={() => setAccepted(true)}
        />
        <button
          type="button"
          onClick={() => {
            setPosition(0);
            setAccepted(false);
          }}
          className="cursor-pointer self-center text-xs font-semibold text-content-brand"
        >
          Reset
        </button>
        <SlideToAccept
          steps={5}
          value={5}
          onValueChange={() => {}}
          accepted
          acceptedLabel="Accepted state"
        />
      </div>
    </SectionShell>
  );
}
