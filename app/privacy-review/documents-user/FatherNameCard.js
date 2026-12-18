"use client";

import { Accordion } from "@base-ui/react/accordion";
import { IconChevronDown, IconUser } from "@tabler/icons-react";
import Button from "../../components/Button";
import TextField from "../../components/TextField";
import { CardIcon, StatusBadge } from "../ConsentCards";

// Letters, spaces, dots, apostrophes and hyphens; at least two letters.
const NAME_PATTERN = /^[A-Za-z][A-Za-z .'-]*[A-Za-z.]$/;

const triggerClass =
  "group flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-selected";

const panelClass =
  "h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0";

/** Collapsible card to fill in the father's name, confirmed with a button,
 * like the PAN card on /onboarding/pan. Once confirmed the subtitle shows
 * the name; re-opening it lets you edit and confirm again. Render inside an
 * Accordion.Root. */
export default function FatherNameCard({ value, onChange, saved, onSave }) {
  const name = value.trim().replace(/\s+/g, " ");
  const isValid = NAME_PATTERN.test(name);
  const error =
    value.length > 1 && !/^[A-Za-z .'-]*$/.test(value)
      ? "Use letters only"
      : "";

  return (
    <Accordion.Item
      value="father-name"
      className="overflow-hidden rounded-2xl border border-border-primary bg-background-primary"
    >
      <Accordion.Header render={(props) => <h2 {...props} />}>
        <Accordion.Trigger className={triggerClass}>
          <CardIcon done={Boolean(saved)} icon={IconUser} />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm/6 font-bold text-content-primary">
              Father’s name
            </span>
            <span className="truncate text-xss/4 text-content-secondary">
              {saved || "We need this for your KYC"}
            </span>
          </span>
          {saved ? (
            <StatusBadge done />
          ) : (
            <span className="shrink-0 rounded-full bg-background-secondary px-2.5 py-1 text-xss/4 font-semibold text-content-secondary">
              To fill
            </span>
          )}
          <IconChevronDown
            size={20}
            stroke={2}
            aria-hidden="true"
            className="shrink-0 text-content-secondary transition-transform duration-200 group-data-panel-open:rotate-180"
          />
        </Accordion.Trigger>
      </Accordion.Header>

      <Accordion.Panel className={panelClass}>
        <div className="flex flex-col gap-4 px-4 pt-1 pb-4">
          <TextField
            label="Father’s full name"
            value={value}
            onChange={(next) => onChange(next.slice(0, 60))}
            error={error}
            autoComplete="off"
            autoCapitalize="words"
            spellCheck={false}
            maxLength={60}
          />
          <Button
            disabled={!isValid || name === saved}
            onClick={() => onSave(name)}
          >
            {saved ? "Update name" : "Confirm name"}
          </Button>
        </div>
      </Accordion.Panel>
    </Accordion.Item>
  );
}
