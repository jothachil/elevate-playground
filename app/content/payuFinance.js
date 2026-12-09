/**
 * PayU Finance documents for the three-card consent screen
 * (/privacy-review/documents-payu). Same block shapes as privacyPolicy.js:
 *   "text"                    → paragraph
 *   { heading: "…" }          → sub-heading
 *   { list: ["…", …] }        → bulleted list
 *
 * The privacy policy is summarised from https://payufin.in/privacy-policy and
 * the user consents come from https://payufin.in/user-consents/lazypay (both
 * fetched 2026-12-09). The CIBIL & Experian terms are not published on
 * payufin.in, so they are a PLACEHOLDER until the final text is supplied.
 */

// ── 1. PayU Finance Privacy Policy (summary) ────────────────────────────
// A plain-language summary of https://payufin.in/privacy-policy, section by
// section; the card's link opens the full statement.

export const payuPrivacyTitle = "PayU Finance Privacy Statement";
export const payuPrivacyUrl = "https://payufin.in/privacy-policy";

export const payuPrivacySections = [
  {
    id: "pp1",
    title: "1. Who we are",
    body: [
      "PayU Finance India Private Limited is a non-banking financial company registered with the RBI, part of the Prosus group. It offers loans and credit through its own apps and websites and through lending service providers such as LazyPay.",
      "This statement explains how PayU Finance collects, stores, uses, shares and protects your personal and sensitive personal information. By using its services you confirm you have read it.",
    ],
  },
  {
    id: "pp2",
    title: "2. What we collect",
    body: [
      {
        list: [
          "Identity and log-in details",
          "Contact details",
          "Financial details: bank account, e-NACH and UPI IDs, salary and income",
          "KYC details: identity documents, photo, PAN",
          "Payment and transaction details",
          "Usage and device details: IP address, device, location, pages visited",
          "Credit details: credit reports and scores, employment and income documents, bank statements",
          "Marketing and communication preferences",
          "Phone data such as camera, microphone and location, accessed once for KYC and only with your consent",
        ],
      },
      "Lending service providers may access phone data once, while your application is in progress. Only PayU Finance stores it.",
    ],
  },
  {
    id: "pp3",
    title: "3. Where it comes from",
    body: [
      "From you, when you sign up, apply, transact, contact support or grant permissions.",
      "From others: merchants, banks and payment partners, lending service providers, PayU group companies, credit bureaus, the Central KYC Registry, fraud-prevention agencies and public sources.",
    ],
  },
  {
    id: "pp4",
    title: "4. Your consent",
    body: [
      "Sensitive personal information is processed only with your consent. Where the law needs a specific consent, it is asked for separately.",
      "If you choose not to share some information, some features or services may not be available to you.",
    ],
  },
  {
    id: "pp5",
    title: "5. How we use it",
    body: [
      {
        list: [
          "Verifying you and setting up your account, including KYC",
          "Assessing, granting and monitoring your credit, and processing your transactions",
          "Preventing fraud and managing risk",
          "Meeting legal and regulatory obligations",
          "Supporting you and sending service updates",
          "Marketing PayU Finance and partner products",
          "Research and product improvement",
        ],
      },
    ],
  },
  {
    id: "pp6",
    title: "6. Who we share it with",
    body: [
      {
        list: [
          "PayU group companies",
          "Credit bureaus, as the Credit Information Companies (Regulation) Act allows",
          "Merchants, for buy now pay later purchases",
          "The Central KYC Registry, as the law requires",
          "Banking and financial partners",
          "Service providers, for KYC, eligibility checks and storage",
          "Lending service providers",
          "Law enforcement and government authorities, when legally required",
        ],
      },
      "Explicit consent is taken before sensitive information is shared, except for regulatory or statutory purposes.",
    ],
  },
  {
    id: "pp7",
    title: "7. Marketing and storage",
    body: [
      "You may get messages from PayU Finance, its group companies or partners. You can opt out with the unsubscribe link or by writing to privacy@payufin.com.",
      "Data about PayU Finance products, including credit details and phone data, is stored in India, as the RBI requires.",
    ],
  },
  {
    id: "pp8",
    title: "8. How long we keep it",
    body: [
      "Data is kept as long as needed for its purpose, including while your loan is active, and as the law requires. KYC records are kept for at least 5 years.",
    ],
  },
  {
    id: "pp9",
    title: "9. Your rights",
    body: [
      "You can ask to review, correct or delete your personal information. Some data must be kept by law. Withdrawing consent or asking for deletion needs written notice and repayment of any amount you owe.",
    ],
  },
  {
    id: "pp10",
    title: "10. Security, changes and contact",
    body: [
      "PayU Finance uses physical, technical and organisational safeguards to protect your data, and does not knowingly collect data from minors.",
      "This statement may change; the current version is always on the website and app.",
      "Questions: privacy@payufin.com. Complaints go to the Grievance Redressal Officer at the Mumbai registered office.",
    ],
  },
];

// ── 2. User consents (payufin.in/user-consents/lazypay) ─────────────────

export const userConsentsTitle = "Consents & Authorizations";
export const userConsentsUrl = "https://payufin.in/user-consents/lazypay";

export const userConsentsSections = [
  {
    id: "uc1",
    title: "Borrower data",
    body: [
      "I hereby irrevocably and unconditionally give the following consents and authorizations:",
      "1. I authorise PayU Finance India Private Limited (Lender) to collect, use, store, process and share all information in relation to my contract/arrangements available with the Lender, LazyPay Private Limited (being the lending service provider (LSP) of the Lender) and/or any other third party, in relation to, and for the purpose of determining my eligibility for the loan/credit facility (Loan) and/or for ongoing credit and risk assessment undertaken/ to be undertaken by the Lender during the tenure of the Loan and/or for the purposes of recovery of the Loan granted to me by the Lender. Such information shall include, but is not limited to: name, date of birth, PAN, net monthly salary, employer category, employer name, communication address pin-code, salary credit mode (cash or bank), provided by me to the LSP (collectively, the Borrower Data). I agree that the LSP and/or the Lender may seek additional consents or authorisations from me (if the same is mandated under applicable laws) to seek additional information/data as Borrower Data for the purposes of providing the Loan.",
      "2. I hereby acknowledge that the Loan/Credit Facility will be extended to me on the basis of Borrower Data and my other personal information (collectively referred to as My Data) shared by me with the LSP for onward sharing with the Lender (and its service providers / agents / representatives). I confirm and consent that the LSP is authorised to collect, use, transfer, share, process and store My-Data with the Lender and the Lender may further share, process or transfer My-Data to its agents, representatives and service providers, as and when required by the Lender and/or the LSP and till such time I remain subscribed to the Loan or the Loan is extended or I continue to remain onboarded, either with the Lender or on the digital lending platform of the LSP.",
    ],
  },
  {
    id: "uc2",
    title: "Credit bureaus and KYC",
    body: [
      "3. I appoint the Lender, as my authorized representatives to receive my credit information from TransUnion CIBIL Limited and/or any other credit information company (collectively referred to as Credit Bureaus). I hereby unconditionally consent to and instruct each Credit Bureau to provide my credit information to the Lender for undertaking, amongst other, my credit assessment and/or monitoring my credit worthiness, from time to time.",
      "4. I authorize and grant consent to the Lender to obtain, receive, process and store my know-your customer (KYC) details/documents from Central KYC Registry and/or any other similar entity(ies)/body(ies), for undertaking, amongst other, my credit assessment, onboarding, conducting due diligence and monitoring my credit worthiness, etc., from time to time.",
    ],
  },
  {
    id: "uc3",
    title: "Sharing credit and KYC information",
    body: [
      "5. I authorize and grant consent to the Lender to share with, or disclose, subject to applicable laws, my credit information, and/or any other information(s)/document(s) received by the Lender from Credit Bureaus, and KYC details/documents held with or received by the Lender with:",
      {
        list: [
          "(a) its agents or service providers for the purposes of: (i) evaluation of my Loan application, sanctioning and granting Loan to me; (ii) conducting credit assessment for sanctioning Loan to me, (iii) conducting due diligence on me and monitoring my credit worthiness in relation to the Loan availed or proposed to be availed by me, (iv) undertaking collections and recovery services; and (v) such other purpose as may be deemed appropriate by the Lender, and",
          "(b) with regulators, other governmental authorities and courts / tribunals.",
        ],
      },
    ],
  },
  {
    id: "uc4",
    title: "PAN and device access",
    body: [
      "6. I authorize and grant consent to the Lender to obtain, receive, process, verify and store my PAN number/copy of PAN card/Pan details from Protean eGov Technologies Limited (formerly NSDL e-Governance Infrastructure Limited), for undertaking, amongst other, my credit assessment, onboarding, conducting due diligence and monitoring my credit worthiness, etc., from time to time.",
      "7. I authorize the Lender and/or the LSP for one-time access to the camera, microphone, location, or any other facility of my electronic devices for the purpose of onboarding/KYC requirements for availing the Loan from the Lender.",
    ],
  },
  {
    id: "uc5",
    title: "How long data is kept",
    body: [
      "8. I hereby agree and acknowledge that My-Data can be, subject to the provisions of applicable laws, collected, used, processed, stored and shared by the Lender with the LSP and/or other third party and in each case, their respective agents, representatives and service providers, as and when required by the Lender, in relation to the Loan availed/proposed to be availed by me from the Lender till such time I: (a) repay to the Lender all outstanding payments in relation to the Loan availed by me from the Lender and close the Loan or (b) remain associated with the Lender or (c) as may be required by applicable laws or directions of a regulatory or statutory authority (whichever is later).",
    ],
  },
  {
    id: "uc6",
    title: "Withdrawing or refusing consent",
    body: [
      "9. I hereby agree and acknowledge that in the event where I revoke/withdraw my consent to collect, store, use, process or share any information in relation to me that is in the nature of My-Data, I shall intimate the Lender in writing, and shall immediately cease the use of the Loan availed from the Lender and make payments of all amounts in relation to the Loan including, without limitation, the disbursed amount and the interest thereon, including any other charges and fees as specified in the facility documents that I have entered with the Lender, that have remain unpaid or are outstanding;",
      "10. I hereby agree and acknowledge that in the event where I do not provide my consent for collection, storage, processing, sharing and use of My-Data as requested above, the Lender may, at its sole discretion, not provide or cease to provide the Loan to me;",
    ],
  },
  {
    id: "uc7",
    title: "Scope of these consents",
    body: [
      "11. These authorizations / consents are in addition to and without diluting the general consent available under the applicable law and/or granted by me in any other document or agreement or manner, from time to time.",
      "12. I hereby agree and acknowledge that these consents and authorizations form a part of the agreement/ facility document to be entered into by me in relation to the Loan and shall be designated as a facility document by the Lender.",
      "13. I acknowledge and agree that I may request to delete or erase any personal information (including, but not limited to, Borrower Data) to the extent permitted under the Lender's Privacy Policy and applicable laws (provided however that I acknowledge and agree that notwithstanding any such request by me, the Lender and/or the relevant third parties may retain such information to the extent required under applicable laws or as per statutory or regulatory requirements).",
      "14. I hereby consent to the Privacy policy of PayU Finance which have been read and understood by me.",
    ],
  },
  {
    id: "uc8",
    title: "Location and device metadata",
    body: [
      { heading: "15. Location" },
      "I hereby consent PayU finance to authorize access, collect, and store my geographical location data on its servers. PayU finance may utilize this data to provide hyper-local services and enhanced application functionalities, prevent fraud, verify my address, determine the place of execution or acceptance of documents, and ensure regulatory compliance.",
      { heading: "16. Metadata" },
      "I hereby consent PayU finance to collect, access, and store metadata regarding my mobile device state. I acknowledge that this data will be utilized to establish this mobile device as a trusted device, enhance security, and mitigate operational risks, including but not limited to fraud prevention and risk management.",
    ],
  },
  {
    id: "uc9",
    title: "Declarations",
    body: [
      "17. I hereby confirm that I am an Indian National having tax residency in India and am not a tax residency of USA or any other country.",
      "18. I hereby consent that all information submitted by me to PayU Finance is true and correct to the best of my knowledge. I undertake to inform PayU Finance within thirty (30) days of any changes to the information or documents submitted by me.",
    ],
  },
  {
    id: "uc10",
    title: "Third parties we share data with",
    body: [
      "19. We may share or disclose your personal data with associated technology partners, lending partners and other associated third parties such as credit bureaus and recovery teams. This disclosure may be required for us to provide you access to our products and services and use of our Platform. The details of the third parties and the purpose of data are mentioned below.",
      {
        list: [
          "TransUnion CIBIL: To fetch your Credit Information Report (CIR), credit history and credit scores to assess your loan eligibility and creditworthiness.",
          "Experian: To fetch your Credit Information Report (CIR), credit history and credit scores to assess your loan eligibility and creditworthiness.",
          "Perfios Software Solutions Private Limited: To facilitate secure identity verification (KYC) by validating PAN details.",
          "Trackwizz: To facilitate secure identity verification (KYC) by validating Anti-Money Laundering screening checks.",
          "KYCKart: To facilitate secure identity verification (KYC) by validating PAN and aadhaar linkage.",
          "CKYCR: To search, download, or upload your KYC records to the Central KYC Registry as mandated by RBI.",
          "HyperVerge: (a) For fetching your government-issued documents for performing KYC and address verification via Digilocker; (b) For facilitating V-KYC process to perform KYC; (c) For capturing and validating user's upload photo.",
          "Decentro: For fetching your government-issued documents for performing KYC and address verification via Digilocker.",
          "Gupshup Technology (India) Private Limited: To manage your communications with us via instant messaging.",
          "Digiotech Solutions Private Limited: To facilitate digital execution of NACH and UPI mandate services for automated repayment from your bank accounts.",
        ],
      },
    ],
  },
];

// ── 3. CIBIL & Experian terms (placeholder) ─────────────────────────────

export const bureauTermsTitle = "CIBIL & Experian Terms and Conditions";
export const bureauTermsUrl = null;

export const bureauTermsSections = [
  {
    id: "bureau1",
    title: "1. TransUnion CIBIL",
    body: [
      "Placeholder: the final TransUnion CIBIL terms and conditions go here.",
      "By accepting, you let PayU Finance fetch your Credit Information Report, credit history and credit score from TransUnion CIBIL Limited to assess your loan eligibility and creditworthiness.",
    ],
  },
  {
    id: "bureau2",
    title: "2. Experian",
    body: [
      "Placeholder: the final Experian terms and conditions go here.",
      "By accepting, you let PayU Finance fetch your Credit Information Report, credit history and credit score from Experian to assess your loan eligibility and creditworthiness.",
    ],
  },
  {
    id: "bureau3",
    title: "3. How long this consent lasts",
    body: [
      "Placeholder: how long the bureau consent is valid and how to withdraw it.",
    ],
  },
];

// ── PayU Finance Terms & Conditions (placeholder) ───────────────────────
// payufin.in does not publish a T&C page; replace with the final text.

export const payuTermsTitle = "PayU Finance Terms and Conditions";
export const payuTermsUrl = null;

export const payuTermsSections = [
  {
    id: "payu-tnc1",
    title: "1. About these terms",
    body: [
      "Placeholder: the final PayU Finance terms and conditions go here.",
      "These terms apply to the credit facility that PayU Finance India Private Limited (the Lender) offers through LazyPay Private Limited, its lending service provider.",
    ],
  },
  {
    id: "payu-tnc2",
    title: "2. Your credit facility",
    body: [
      "Placeholder: the limit, tenure, interest and fees of the facility are set out in the Key Facts Statement and the loan agreement.",
    ],
  },
  {
    id: "payu-tnc3",
    title: "3. Repayment",
    body: [
      "Placeholder: how and when you repay, and what happens if a payment is missed.",
    ],
  },
  {
    id: "payu-tnc4",
    title: "4. Grievance redressal",
    body: [
      "Placeholder: how to raise a complaint and who the grievance redressal officer is.",
    ],
  },
];

// ── Insurance Terms & Conditions (placeholder) ──────────────────────────
// No source text yet; replace with the insurer's final terms.

export const insuranceTermsTitle = "Insurance Terms and Conditions";
export const insuranceTermsUrl = null;

export const insuranceTermsSections = [
  {
    id: "ins1",
    title: "1. The cover",
    body: [
      "Placeholder: the final insurance terms and conditions go here.",
      "What the policy covers, who the insurer is, and how long the cover lasts.",
    ],
  },
  {
    id: "ins2",
    title: "2. Premium",
    body: [
      "Placeholder: the premium, how it is charged, and whether it is added to your loan.",
    ],
  },
  {
    id: "ins3",
    title: "3. Exclusions",
    body: ["Placeholder: what the policy does not cover."],
  },
  {
    id: "ins4",
    title: "4. Claims and cancellation",
    body: [
      "Placeholder: how to make a claim, the free-look period, and how to cancel.",
    ],
  },
];
