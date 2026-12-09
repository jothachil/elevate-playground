import { atomWithStorage } from "jotai/utils";

// Mobile number entered on /onboarding, shown again on the OTP screen.
// Persisted so a reload mid-flow keeps it.
export const onboardingMobileAtom = atomWithStorage("onboarding.mobile", "");
