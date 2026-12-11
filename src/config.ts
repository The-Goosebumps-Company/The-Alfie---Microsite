// Every setting that may change before launch lives here.
export const config = {
  // No confirmed month yet: show the year only.
  opening: "2027",
  socialHandle: "@the_alfie_sa", // official Instagram (confirmed 2026-12-10)
  socialUrl: "https://www.instagram.com/the_alfie_sa/",
  siteUrl: "https://thealfie.co.za",
  // The Google Sheet's Apps Script web-app address (see google-sheets/README.md). When set, the
  // GitHub Pages site saves every sign-up to the sheet; when empty it stays a preview that saves nothing.
  // NEXT_PUBLIC_SHEETS_URL overrides it for local test builds.
  sheetsUrl:
    process.env.NEXT_PUBLIC_SHEETS_URL ||
    "https://script.google.com/macros/s/AKfycbxUJHE0cZ9G0i9ibxeu85uIICReLc0Nd9WQCk_M5WiF6wsC69mrdRXeKhBe5k9UwxsF/exec",
  privacyUrl: "/privacy", // placeholder page
  termsUrl: "/terms", // placeholder page
  competitionTermsUrl: "/terms#call-ups", // placeholder; needed if The Bench becomes a draw
  // Bump this whenever the opt-in or privacy wording in copy.ts changes.
  consentTextVersion: "2026-12-10.v3",
  // POPIA "responsible party": who decides how Bench data is used. TBC between Marble, G&G
  // and Heineken; shown in the consent line and the privacy policy.
  responsibleParty: "The Alfie",
  privacyEmail: "privacy@thealfie.co.za", // TBC: the Information Officer's address
  minimumAge: 18,
  ageCookieDays: 30,
  // Per IP. Street scans share mobile-network IPs, so keep this generous.
  rateLimit: { max: 30, windowMs: 10 * 60 * 1000 },
  defaultSource: "direct",
} as const;

// The six featured sports, shown as tiles. Guests can add others under "Other".
export const SPORTS = ["Rugby", "Tennis", "F1", "Soccer", "Cricket", "Golf"];
// Other spellings guests might type, saved under the featured name.
export const SPORT_ALIASES: Record<string, string> = {
  football: "Soccer",
  "formula 1": "F1",
  "formula one": "F1",
};
export const MAX_SPORTS = 12;
export const MAX_SPORT_LENGTH = 30;

// The four audiences from Grid's brand deck. The keys are what's saved (they match the database
// enum); guests see the plain-language names in copy.ts. Array order is the order on screen.
export const FAN_TYPES = ["passionate", "connoisseur", "social", "uninitiated"] as const;
export type FanType = (typeof FAN_TYPES)[number];

export const COUNTRY_CODES = [
  { code: "+27", label: "ZA +27" },
  { code: "+264", label: "NA +264" },
  { code: "+267", label: "BW +267" },
  { code: "+263", label: "ZW +263" },
  { code: "+258", label: "MZ +258" },
  { code: "+44", label: "UK +44" },
  { code: "+1", label: "US +1" },
  { code: "+61", label: "AU +61" },
  { code: "+971", label: "AE +971" },
] as const;
