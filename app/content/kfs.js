/**
 * Key Facts Statement (KFS) for the LazyPlus facility from PayU Finance,
 * split into one entry per section for the /privacy-review/documents flow.
 * Same shape as privacyPolicy.js.
 *
 * Source: a real KFS PDF supplied by the product team. The legal wording is
 * kept as in the source; only PDF line-break and encoding artifacts are
 * cleaned up.
 *
 * SAMPLE VALUES: every borrower-specific value (identification number, name,
 * address, PAN and the three credit-limit amounts) is replaced with an
 * obviously fake sample so no real customer's data lives in the prototype.
 * In production these come from the borrower's application.
 */

export const kfsTitle = "Key Facts Statement";

// Sample borrower — not a real person.
const sample = {
  borrowerId: "1000000000000000001",
  name: "Sample Borrower",
  address: "12 Sample Street, Sample Nagar, Mumbai, MH, IN, 400001",
  pan: "******000X",
  facilityLimit: "INR 2,40,000.00",
  trancheLimit: "INR 10,000.00",
  availableLimit: "INR 10,000.00 less the Outstanding",
};

const limitReview = (name) => [
  `The ${name} is subject to review from time to time based on any changes in the risk profile of the Borrower, as determined by the Lender in its sole discretion.`,
  `The Lender may from time to time, at the request of the Borrower or after obtaining prior consent of the Borrower, by way of dashboard notification on the Service Platform or otherwise, enhance the ${name} at its sole discretion.`,
  `The Lender may from time to time, by giving a prior intimation to the Borrower by way of dashboard notification on the Service Platform or otherwise, reduce the ${name} at its sole discretion.`,
];

const noFurtherDrawdown =
  "Notwithstanding anything to the contrary contained in any Facility Documents, the Borrower shall not be eligible to make any further drawdown or utilization under the Facility irrespective of the available Facility Eligibility Limit and/or Tranche Eligibility Limit if: (i) the Total Amount Due at any point during the Tenure of the Facility is not paid in full by the relevant Due Date, or (ii) the Total Amount Due and/or Outstanding at any point during the Tenure of the Facility equals or exceeds the Available Limit.";

const chargeRevision = (name) => [
  `In relation to the above, the ${name} may be changed / modified / revised:`,
  {
    list: [
      "A. at the sole discretion of the Lender based on, among other things, the behaviour and performance of the Borrower;",
      "B. pursuant to directions issued by RBI or other Governmental Authorities; and",
      "C. at the sole discretion of the Lender for any other reason whatsoever but subject to Applicable Law.",
    ],
  },
  `Any such variation or change or revision in the ${name} will be applied prospectively. The Lender shall intimate the Borrower by giving a reasonable notice of 15 days prior to such change, by way of dashboard notification on the Service Platform or otherwise.`,
];

export const kfsSections = [
  {
    id: "kfs1",
    title: "About this statement",
    body: [
      "Please read carefully before confirming your acceptance.",
      "Date: 22-10-2021",
      "This is with reference to the Application Form submitted by the Borrower for availing the LazyPlus facility (Facility) from PayU Finance India Private Limited (as the Lender). The Borrower confirms that it has applied for the Facility and irrevocably and unconditionally accepts and confirms the following:",
    ],
  },
  {
    id: "kfs2",
    title: "Borrower details",
    body: [
      {
        table: [
          ["Particulars", "Details"],
          ["Borrower identification number", sample.borrowerId],
          ["Name of the Borrower", sample.name],
          ["Address of the Borrower", sample.address],
          ["PAN", sample.pan],
        ],
      },
    ],
  },
  {
    id: "kfs3",
    title: "Purpose",
    body: [
      "The Borrower can draw down or utilize the Facility for any of the following:",
      {
        list: [
          "for making payments to any merchant (either directly to such merchant or to any agent of such merchant) selling goods and/or services online on any Source Platform resulting from any purchase transaction concluded by the Borrower using the deferred payment option (DPO Checkout); and/or",
          "as a one-time payment option for settling of any outstanding amounts due by the Borrower to various merchant(s) resulting from any payment transactions concluded by the Borrower using the buy-now-pay-later option offered by such merchant(s) using any services or facilities provided by or through LazyPay Private Limited to such merchant(s) (BNPL Settlement); and/or",
          "as a one-time payment option for settling of any outstanding amounts which are due and payable by the Borrower to the Lender under the existing LazyPlus facility availed by the Borrower from the Lender (Existing Outstanding); and/or",
          "for receiving cash disbursal in the Borrower’s bank account as approved by the Lender (Cash Disbursement); and/or",
          "for making payment towards rent/lease payment to any landlord/lessor whose premises has been taken on rent/lease by the Borrower (Rent Payment); and/or",
          "for making payment to any bharat bill payment operating unit (BBPOU) towards settling of the bills of the Borrower raised by certain identified billers listed on the Service Platform (Bill Payment)",
        ],
      },
      "Manner of utilization of this Facility shall be more particularly described in the Facility Documents.",
    ],
  },
  {
    id: "kfs4",
    title: "Facility Eligibility Limit",
    body: [
      "Overall eligibility limit assigned to the Borrower for the Tenure of the Facility.",
      { heading: sample.facilityLimit },
      ...limitReview("Facility Eligibility Limit"),
      "The total Facility Eligibility Limit assigned to the Borrower may be utilized or drawn down by the Borrower, which will be adjusted proportionately during each calendar month of the Tenure by reference to the applicable Tranche Eligibility Limit set out in the Facility Documents. The amount drawn down or utilized: (i) on any day of a calendar month shall not exceed the applicable Available Limit, and (ii) under all Tranches collectively shall not exceed the overall Facility Eligibility Limit, assigned to the Borrower.",
    ],
  },
  {
    id: "kfs5",
    title: "Tranche and Available Limits",
    body: [
      { heading: "(a) Tranche Eligibility Limit" },
      "Monthly eligibility limit assigned to a Borrower during any applicable calendar month during the Tenure of the Facility.",
      { heading: sample.trancheLimit },
      "The Borrower is eligible to utilize the Tranche Eligibility Limit during each calendar month by way of one or more utilizations or drawdowns (all utilizations or drawdowns during a month upto the Tranche Eligibility Limit being referred to as a Tranche).",
      "The Tranche Eligibility Limit allotted under each Tranche, if not utilized during the relevant month, shall lapse and shall not be available to be utilized under any subsequent calendar months during the Tenure.",
      ...limitReview("Tranche Eligibility Limit"),
      noFurtherDrawdown,
      { heading: "(b) Available Limit" },
      "The maximum permissible limits assigned to the Borrower at any given point of time during the Tenure of the Facility.",
      { heading: sample.availableLimit },
      ...limitReview("Available Limit"),
      noFurtherDrawdown,
    ],
  },
  {
    id: "kfs6",
    title: "Interest Rate",
    body: [
      {
        heading:
          "DPO Checkout, BNPL Settlement, Cash Disbursement, Rent Payment and Bill Payment",
      },
      "Where the Facility has been drawn down or utilized for DPO Checkout and/or BNPL Settlement and/or Cash Disbursement and/or Rent Payment and/or Bill Payment, then:",
      {
        list: [
          "a. if the Borrower pays the Total Amount Due in respect of a Tranche in full on or prior to the relevant Due Date, the Borrower shall not be liable to pay any Interest on the Total Amount Due; and",
          "b. if the Borrower fails to pay the Total Amount Due in respect of a Tranche in full on or prior to the relevant Due Date, the Borrower shall be liable to pay Interest at the Interest Rate of 3.5% per month (42% per annum) on the Total Amount Due (as more specifically set out in the Utilization Advice(s) and/or Statements and/or other Facility Documents issued) and such total amounts shall constitute the Total Amount Due thereafter.",
        ],
      },
      { heading: "Existing Outstanding" },
      "Where the Facility has been drawn down or utilized for settling Existing Outstanding, the Borrower shall be liable to pay Interest at the Interest Rate of 3.5 % per month (42% per annum) on the balance Outstanding amount that remains unpaid (as more specifically set out in the Utilization Advice(s) and/or Statements and/or other Facility Documents) and such total amounts shall constitute the Outstanding thereafter.",
      "In relation to the above:",
      {
        list: [
          "the Lender may, in its sole discretion, reduce the Interest Rate and/or the total interest payable on the Facility in the event where the merchant(s) on the Source Platform or otherwise and/or any other entity approved by the Lender offers to the Lender to bear any part of the interest payable by the Borrower in relation to the Facility and/or any specific drawdowns or utilizations;",
          "the Interest Rate may be varied from time to time at the sole discretion of the Lender based on, among other things, the behaviour and performance of the Borrower;",
          "subject to Applicable Law, the Lender may at its sole discretion also change the Interest Rate from time to time, even otherwise;",
          "the Interest Rate may also be changed pursuant to directions issued by RBI or other Governmental Authorities;",
          "any such variation or change or revision in the Interest Rate will be applicable prospectively and the Lender shall intimate the Borrower by giving reasonable notice prior to such change by way of dashboard notification on the Service Platform or otherwise; and",
          "the Borrower shall have an option to prepay the Total Amount Due and/or the Outstanding in case of such change at any time prior to such variation or change or revision taking effect and any payment thereafter will be subject to the applicable varied or changed or revised Interest Rate.",
        ],
      },
    ],
  },
  {
    id: "kfs7",
    title: "Fees and amounts",
    body: [
      { heading: "(iii) Other up-front charges" },
      "Processing fees: The Borrower shall pay a processing fee upto 0 % of the utilization/drawdown amount under the Facility plus applicable Taxes to the Lender in relation to each utilization/drawdown under the Facility towards Rent Payment and Cash Disbursement, which will be deducted from the relevant utilization/drawdown amount and will be notified to the Borrower by the Lender by way of dashboard notification on the Service Platform or otherwise by way of utilization request and/or Utilization Advice and/or Statements and/or other Facility Documents at the time the Borrower undertakes such drawdown/utilization.",
      {
        table: [
          ["Parameter", "Details"],
          ["Insurance charges", "NIL"],
          ["Others (if any)", "NIL"],
          [
            "Net disbursed amount ((i)-(iii))",
            "INR (being the total amount available for disbursement subject to the Facility Documents)",
          ],
          [
            "Total amount to be paid by the Borrower (sum of (i), (ii), and (iii))",
            "INR (assuming that the entire amount under the Facility Eligibility Limits is drawn down in full)",
          ],
          [
            "Annual Percentage Rate — effective annualized interest rate (computed on net disbursed amount using IRR approach and reducing balance method)",
            "42%",
          ],
        ],
      },
    ],
  },
  {
    id: "kfs8",
    title: "Tenure and repayment",
    body: [
      { heading: "(vii) Tenure of the Facility" },
      "The overall tenure of the Facility is 24 (twenty-four) months from the Effective Date.",
      { heading: "(viii)(A) Repayment cycle: Bi-Monthly" },
      "The repayment cycle of the Borrower will be determined by the Lender at its sole discretion on the basis of its internal risk assessment of the Borrower.",
      { heading: "(viii)(B) For Borrower with bi-monthly repayment cycle" },
      {
        list: [
          "For drawdowns or utilizations undertaken from the 1st day of a calendar month to the 15th day of such calendar month, a Statement reflecting the Total Amount Due shall be generated on the 16th day of such calendar month. The Borrower shall be required to pay the Total Amount Due by the 18th day of the calendar month during which the Statement is generated.",
          "For drawdowns or utilizations undertaken from the 16th day of a calendar month to the last day of such calendar month, a Statement reflecting the Total Amount Due shall be generated on the 1st day of the immediate next calendar month. The Borrower shall be required to pay the Total Amount Due by the 3rd day of the calendar month during which the Statement is generated.",
        ],
      },
      { heading: "For Borrower with monthly repayment cycle" },
      "For drawdowns or utilizations undertaken from the 1st day to the last day of a calendar month, a Statement reflecting the Total Amount Due shall be generated on the 1st day of the immediate next calendar month. The Borrower shall be required to pay the Total Amount Due by the 3rd day of the calendar month during which the Statement is generated.",
      "Any changes to the Due Date(s), as specified above, for any drawdown or utilization under this Facility or any Tranche thereunder will be notified to the Borrower by the Lender by way of the Statements and/or dashboard notifications on the Service Platform or otherwise through any other means as the Lender may deem fit.",
      {
        table: [
          ["Parameter", "Details"],
          ["Number of instalments of repayment", "Not Applicable"],
          ["Amount of each instalment of repayment", "Not Applicable"],
        ],
      },
    ],
  },
  {
    id: "kfs9",
    title: "Late payment charges",
    body: [
      "Rate of annualized penal charges/ additional interest in case of delayed payments. Based on the applicable repayment cycle of the Borrower as specified in (viii)(A) above, the following Late Payment Charges shall be levied by the Lender:",
      { heading: "i. In case the Borrower is on a bi-monthly repayment cycle" },
      "If the Borrower does not pay the Total Amount Due, which is equal to or more than INR 50, on or before the relevant Due Date for any reason whatsoever, then Late Payment Charges (exclusive of Taxes) at the rate upto INR 35 will be levied on a daily basis from the date of default until the Total Amount Due and the related Outstandings is paid. The Late Payment Charges will be in addition to the applicable Total Amount Due.",
      { heading: "ii. In case the Borrower is on a monthly repayment cycle" },
      "If the Borrower does not pay the Total Amount Due, which is equal to or more than INR 500, on or before the relevant Due Date for any reason whatsoever, then Late Payment Charges (exclusive of Taxes) of (i) INR 250 on a monthly basis, or (ii) at the rate of 4% per month of the Outstanding principal amount (whichever is higher), shall be levied from the date of default until the Total Amount Due and the related Outstandings is paid. However, in no case, shall the Late Payment Charges exceed a total amount of INR 5,000. The Late Payment Charges will be in addition to the applicable Total Amount Due.",
      ...chargeRevision("Late Payment Charges"),
    ],
  },
  {
    id: "kfs10",
    title: "Other charges and taxes",
    body: [
      {
        table: [
          ["Parameter", "Details"],
          ["Rate of annualized other penal charges (if any)", "Not Applicable"],
          ["Other contingent charges (if any)", "Not Applicable"],
          ["NACH registration failure charges", "Not Applicable"],
        ],
      },
      { heading: "NACH/e-mandate/auto debit bounce charges" },
      "If the Borrower has enabled an auto debit facility for any amounts payable by the Borrower under the Facility Documents and any such auto debit request is declined for any reason, then bounce charges upto INR 500 (Indian Rupees Five Hundred) plus applicable Taxes will be levied for each such instance.",
      ...chargeRevision("bounce charges"),
      { heading: "Taxes and Levies" },
      "All the charges indicated in the Facility Documents shall be exclusive of all taxes and statutory levies as may be applicable on the same including, without limitation, GST at the rate of 18% (or any other rate that may be specified by the relevant Governmental Authority in this regard from time to time) together with any cess, and such taxes and statutory levies shall be payable by the Borrower as specified in the Facility Documents.",
    ],
  },
  {
    id: "kfs11",
    title: "Cooling off period",
    body: [
      "Cooling Off Period/ Look-up Period during which Borrower shall not be charged any penalty on prepayment of loan:",
      {
        heading:
          "3 (three) days from the date of first drawdown/utilization under the Facility.",
      },
      "During the aforesaid Cooling Off Period, the Borrower may decide not to continue with the Facility, without being liable to pay any prepayment charges. However, the Borrower shall be liable to pay the outstanding principal amount under the Facility and the proportionate Interest as accrued (based on the Annual Percentage Rate as mentioned in this KFS). Upon such payment by the Borrower, the Facility shall cease to be available and the Facility Documents shall stand terminated.",
    ],
  },
  {
    id: "kfs12",
    title: "Recovery and referral partners",
    body: [
      "Details of LSP acting as recovery agent and authorized to approach the Borrower.",
      { heading: "Recovery Partner" },
      "Paysense Services India Pvt Ltd. Address: Empresa Building, Fourth Floor, Second Road, Khar West, Mumbai, Maharashtra, 400 052, India. Website: https://www.gopaysense.com/",
      { heading: "Referral Partner" },
      "LazyPay Private Limited. Address: Empresa Building, Sixth Floor, Second Road, Khar West, Mumbai, Maharashtra, 400 052, India. Website: https://lazypay.in/. Mobile Application: LazyPay",
    ],
  },
  {
    id: "kfs13",
    title: "Grievance redressal",
    body: [
      "Name, designation, address and phone number of nodal grievance redressal officer designated specifically to deal with FinTech/ digital lending related complaints/ issues.",
      { heading: "Mr Suraj Sapte, Grievance Redressal Officer" },
      "Contact: 022-69821144 [Monday to Friday 10 AM to 7 PM]. Email: grievanceredressalofficer@payufin.com. Address: Shiv Building, Fourth Floor, Crossing of Sahar Road, Vile Parle East, Mumbai, Maharashtra, 400 057, India",
      { heading: "Ms Bhavana Bharat, Nodal Officer" },
      "Contact: 022-69821177 [Monday to Friday 10 AM to 7 PM]. Email: nodalofficer@payufin.com. Address: Shiv Building, Fourth Floor, Crossing of Sahar Road, Vile Parle East, Mumbai, Maharashtra, 400 057, India",
    ],
  },
  {
    id: "kfs14",
    title: "Lender details",
    body: [
      { heading: "PayU Finance India Private Limited" },
      "Registered office address: Shiv Building, Fourth Floor, Crossing of Sahar Road, Vile Parle East, Mumbai, Maharashtra, 400 057, India",
      "Corporate office address: 9th Floor, Bestech Business Tower, Sector 48, Sohna Road, Gurugram, Haryana – 122002, India.",
      "Branch office address: Unit bearing no. 214, 1st Floor, DLF South Court Mall, Saket, New Delhi 110017.",
      "Website: https://www.payufin.in. Email: nodalofficer@payufin.com",
      "Privacy policy: Available at https://www.payufin.in/privacy-policy",
    ],
  },
  {
    id: "kfs15",
    title: "Recovery mechanism",
    body: [
      "The Borrower shall be required to pay the amounts due as per the applicable Due Date.",
      "If the Borrower fails to make payments by the applicable Due Date, then the Lender may, at its sole discretion: (i) restrict any further drawdown/utilization under the Facility, (ii) utilize the Payment Instructions available with the Lender for recovering the Outstanding; and (iii) declare an Event of Default under the Facility Documents, in which case the Lender may choose to exercise any or all of the rights available to it under the Facility Documents including, but not limited to, the rights and remedies mentioned in the clause providing for consequences of Events of Default in the General Terms and Conditions.",
      "Further, the Lender shall be classifying and/or reporting the Borrower's loan account as a stressed loan account in accordance with Applicable Laws. In this regard, the Borrower must note the following illustrations:",
      {
        list: [
          "i. if the Due Date for payment of any portion of the Outstanding amount is March 31st and the Borrower fails to pay the relevant portion of the Outstanding amount on such date in full before the closure of the day-end process, the loan account of the Borrower shall be classified and reported as overdue with effect from March 31st;",
          "ii. if the aforesaid portion of the Outstanding amount continues to remain overdue for a period of 30 days from the Due Date, that is, the Borrower fails to pay the relevant portion of the Outstanding amount in full before the closure of the day-end process on the 30th day from the Due Date, the loan account of the Borrower shall be classified and reported as a special mention account-1 (SMA-1) on April 30th;",
          "iii. if the aforesaid portion of the Outstanding amount continues to remain overdue for a period of 60 days from the Due Date, that is, the Borrower fails to pay the relevant portion of the Outstanding amount in full before the closure of the day-end process on the 60th day from the Due Date, the loan account of the Borrower shall be classified and reported as a special mention account-2 (SMA-2) on May 30th; and",
          "iv. if the aforesaid portion of the Outstanding amount continues to remain overdue for a period of 90 days from the Due Date, that is, the Borrower fails to pay the relevant portion of the Outstanding amount in full before the closure of the day-end process on the 90th day from the Due Date, the loan account of the Borrower shall be classified and reported as a non-performing asset (NPA) on June 29th.",
        ],
      },
      {
        heading:
          "Note: Illustrations provided above are only indicative of the classification and reporting practices that will be followed by the Lender and do not dilute the liability of the Borrower to pay the entire Outstanding.",
      },
      "For the purpose of undertaking collection and recovery the Lender may, either on its own or through other service providers (including its/their agents), undertake collection or recovery from the Borrower. For details of service providers and/or its/their agents, please refer to https://www.payufin.in/dlp-details/lazypay/",
      "The Lender shall also be reporting defaults of the Borrower with credit information companies.",
    ],
  },
  {
    id: "kfs16",
    title: "Interest rate policy and effective date",
    body: [
      { heading: "Interest Rate Policy" },
      "The interest rate policy of the Lender is available on the website https://www.payufin.in. The Lender shall declare and display the rate of interest (including any revisions in the rate of interest) on its website and the same shall be deemed to be a notice to the Borrower. The Borrower hereby agree that it shall be the duty of the Borrower to keep himself or herself or themselves updated of any such changes or variations in the rate of interest by visiting the website of the Lender as specified above. The Lender may also, but shall not be obligation to, notify the Borrower of any change in the rate of interest. Such revised rate of interest shall be applicable prospectively.",
      { heading: "Effective Date" },
      "The date of acceptance of the GTCs and other Facility Documents by the Borrower. If the Facility Documents are accepted on different dates, then the first such date of acceptance shall be the Effective Date.",
      "All capitalized terms used but not specifically defined in this Key Facts Statement shall have the respective meanings ascribed to them in the Facility Documents.",
    ],
  },
];
