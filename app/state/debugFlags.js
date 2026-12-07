import { atomWithStorage } from "jotai/utils";

// Define reusable debug toggles here. Each atom persists to localStorage so a
// flag survives reloads while you iterate on a flow.
export const debugFlagAtoms = {
  exampleFlag: atomWithStorage("debug.exampleFlag", false),
  // Documents + OTP screen: show a Pay in 3 order instead of an EMI plan.
  payIn3: atomWithStorage("debug.payIn3", false),
};

// Surfaced as switches in the debug panel's "flags" tab.
export const debugFlags = [
  {
    id: "example_flag",
    label: "Example flag",
    atom: debugFlagAtoms.exampleFlag,
  },
  {
    id: "pay_in_3",
    label: "Pay in 3 plan (documents + OTP)",
    atom: debugFlagAtoms.payIn3,
  },
];
