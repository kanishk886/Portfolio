export interface ContactChannel {
  id: string;
  label: string;
  placeholderValue?: string;
  approvedValue?: string;
  hrefPrefix?: string;
  status: "placeholder" | "approved";
  note: string;
}

/**
 * PRIVACY-SAFE CONTACT CONFIGURATION
 * ----------------------------------
 * Personal contact details (phone number, email, social handles) are intentionally
 * withheld and replaced with placeholders until explicit owner approval.
 *
 * To publish verified details later:
 * 1. Set `publishPersonalDetails` to `true`.
 * 2. Populate `approvedValue` and change channel `status` to `"approved"`.
 */
export const CONTACT_CONFIG = {
  publishPersonalDetails: true,
  headline: "LET'S CONNECT.",
  supportingText:
    "I'm open to connecting with professionals, developers and people working in Data Analytics, Data Science, Business Intelligence and AI.",
  privacyNotice:
    "Direct contact endpoints are currently configured in placeholder mode pending owner publication approval.",
  channels: [
    {
      id: "email",
      label: "EMAIL",
      approvedValue: "Kckanishk.22@gmail.com",
      hrefPrefix: "mailto:",
      status: "approved",
      note: "Primary analytical & collaboration inquiries",
    },
    {
      id: "phone",
      label: "PHONE",
      approvedValue: "8368281083",
      hrefPrefix: "tel:",
      status: "approved",
      note: "Direct telephone inquiries",
    },
    {
      id: "linkedin",
      label: "LINKEDIN",
      approvedValue: "https://www.linkedin.com/in/kanishk-chauhan-430104277/",
      hrefPrefix: "",
      status: "approved",
      note: "Professional profile & career timeline",
    },
    {
      id: "github",
      label: "GITHUB",
      approvedValue: "https://github.com/kanishk886",
      hrefPrefix: "",
      status: "approved",
      note: "Code repositories & data science notebooks",
    },
  ] satisfies ContactChannel[],
};
