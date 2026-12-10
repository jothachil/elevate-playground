/**
 * Marketing consents, for /privacy-review/documents-consents. Same block
 * shapes as privacyPolicy.js:
 *   "text"                    → paragraph
 *   { heading: "…" }          → sub-heading
 *   { list: ["…", …] }        → bulleted list
 *
 * PLACEHOLDER: drafted for the prototype, not legal text. Replace with the
 * approved marketing consent wording.
 */

export const marketingConsentsTitle = "Marketing Consents";
export const marketingConsentsUrl = null;

export const marketingConsentsSections = [
  {
    id: "mkt1",
    title: "1. Offers and updates",
    body: [
      "Placeholder: I agree that LazyPay and its lending partners may contact me about offers, new products and features that may interest me.",
    ],
  },
  {
    id: "mkt2",
    title: "2. How you may contact me",
    body: [
      "Placeholder: I agree to be contacted through:",
      {
        list: [
          "SMS and WhatsApp",
          "Email",
          "Push notifications",
          "Phone calls, even if my number is registered on the National Do Not Call registry",
        ],
      },
    ],
  },
  {
    id: "mkt3",
    title: "3. Personalised offers",
    body: [
      "Placeholder: I agree that my usage and transaction data may be used to tailor the offers I receive.",
    ],
  },
  {
    id: "mkt4",
    title: "4. Changing my mind",
    body: [
      "Placeholder: I can withdraw this consent at any time from the app settings or by writing to support. Withdrawing it does not affect my credit line or any service I use.",
    ],
  },
];
