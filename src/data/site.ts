// Single source of truth for business facts shown on the site and in schema.
// Only facts confirmed by the business owner belong here.
// Mobile business: no street address anywhere.

export const SITE = {
  name: "A1 Locksmith Services",
  url: "https://locksmithmontgomeryvillage.com",
  phone: {
    display: "(301) 292-7999",
    href: "tel:+13012927999",
  },
  // Client email. The "g" in "locksmitg" is the real spelling, confirmed by Kobi 2026-12-15.
  email: "a1locksmitgservices@gmail.com",
  region: "Montgomery County, MD",
  // Legal name on the Maryland locksmith license; trade name is `name`.
  legalName: "A1 Super Services LLC",
  // MD Locksmiths Licensing Program, card seen 2026-12-12. Expires 2027-01-13: confirm renewal.
  // Bus. Reg. §12.5-401: licensee name + number must appear on ads (shown in the footer).
  licenseNumber: "297" as string | null,
  yearsInBusiness: "10+",
  // No prices anywhere: "quoted before we start".
  laborWarrantyDays: 30,
  // Must stay identical to the Google Business Profile. Not round-the-clock: never claim all-hours or overnight service.
  hours: [
    {
      label: "Every day",
      display: "6 AM - 11 PM",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "06:00",
      closes: "23:00",
    },
  ] as { label: string; display: string; days: string[]; opens: string; closes: string }[],
} as const;

// The site stays hidden from search engines until launch is approved.
// Set SITE_LIVE=true in the hosting environment only at go-live.
export const SITE_LIVE = process.env.SITE_LIVE === "true";
