import PanChecklist from "../pan/PanChecklist";

// Same as /onboarding/pan, but only the Privacy Policy is a slider: the user
// consents and the CIBIL & Experian terms are checkboxes in the bottom
// sheet that opens on Continue.
export default function Page() {
  return <PanChecklist consentsInSheet />;
}
