// All visible strings. Change wording here, not in components.
// If the opt-in or privacy wording changes, bump consentTextVersion in config.ts.
import { config } from "./config";

export const copy = {
  ageGate: {
    heading: "Before you warm up",
    body: "The Alfie is for guests aged 18 and over. Enter your date of birth.",
    day: "DD",
    month: "MM",
    year: "YYYY",
    dayLabel: "Day",
    monthLabel: "Month",
    yearLabel: "Year",
    button: "Take your seat",
    invalid: "Enter a real date of birth.",
    underage: "Sorry, you need to be 18 or older to visit this site.",
  },
  // Kept to two things: where and when, then the one line that matters.
  hero: {
    eyebrow: `MELROSE ARCH · OPENING ${config.opening}`,
    // Bridges Grid's wrap CTA ("Get Front-Row Access") to The Bench.
    headline: ["Front-row seats", "start on The Bench."], // always two lines
  },
  form: {
    firstName: "First name",
    surname: "Surname",
    email: "Email address",
    emailPlaceholder: "you@email.com",
    mobile: "Mobile number (optional)",
    mobilePlaceholder: "082 123 4567",
    countryCode: "Country code",
    sports: "Sports you follow",
    sportsOther: "Other",
    sportsOtherLabel: "Which other sports?",
    sportsOtherPlaceholder: "e.g. Padel, Boxing",
    fanOptional: "Optional",
    // POPIA: marketing consent is optional, unticked and per channel; the privacy agreement is
    // separate and required. Bump consentTextVersion in config.ts if any of this changes.
    updatesHeading: "Keep me in the game",
    updatesBody: "Send me news, updates and first access to bookings from The Alfie via:",
    emailOptIn: "Email",
    smsOptIn: "SMS",
    updatesNote: "Optional. Unsubscribe any time.",
    privacyBefore: `I agree that ${config.responsibleParty} may use my details to manage my place on The Bench, as set out in the `,
    privacyLink: "Privacy Policy",
    privacyAfter: ".",
    popia: "We keep your details safe under POPIA and never sell them. You can ask to see, correct or delete them at any time.",
    termsBefore: "Joining confirms you're 18 or older and accept the ",
    termsLink: "Terms",
    termsAfter: ".",
    button: "Join the bench",
    loading: "Warming up…",
  },
  // The deck's four audiences in everyday words, so anyone can pick one in a second.
  // Deck names: passionate = The Passionate Fan, connoisseur = The Connoisseur,
  // social = The Social Architect, uninitiated = The Uninitiated Luxury Guest.
  fanSection: {
    heading: "What kind of fan are you?",
  },
  fanTypes: {
    passionate: { title: "The Die-Hard", line: "I never miss a match." },
    connoisseur: { title: "The Good-Life Fan", line: "Great game, great food, great wine." },
    social: { title: "The Organiser", line: "I get the team together and plan the night." },
    uninitiated: { title: "Here for the Vibe", line: "Not big on sport, big on a good night out." },
  },
  // The Bench is the waitlist for booking The Alfie once it's open. Nothing here may read as a
  // ticket or a promise of a booking.
  success: {
    heading: (firstName: string) => `You're on the bench, ${firstName}.`,
    body: "Stay warm. When a seat opens up, you'll hear from us first.",
    reserveLabel: "RESERVE No.",
    reserveNote: "Your place on The Bench. Hold on to it.",
    nextHeading: "What happens next",
    steps: [
      { title: "You’re on the bench", line: "Your reserve number is saved. There’s nothing else you need to do." },
      {
        title: "Wait for the call-up",
        line: "Once The Alfie opens, seats are offered to The Bench in waves. If you’re called up, we’ll email you a personal invitation.",
      },
      { title: "Book your seat", line: "Your invitation is how you book. This page isn’t a booking." },
    ],
    disclaimer: "Joining The Bench doesn’t guarantee a booking. Call-ups are made by The Alfie.",
    // Instagram card: our handle next to the plain Instagram glyph (Meta allows the glyph, unaltered
    // and in one colour, to link to an account; never put our logo inside it).
    follow: { handle: config.socialHandle, line: "Follow us on Instagram" },
    restart: "Back to Kick-Off",
  },
  errors: {
    required: "We'll need this to put you on the bench.",
    email: "That email doesn't look right.",
    suggestion: (s: string) => `Did you mean ${s}?`,
    mobile: "Check your number, e.g. 082 123 4567.",
    name: "Use letters only, please.",
    smsMobile: "Add your mobile number above to get SMS updates.",
    consent: "Please tick this to join The Bench.",
    already: "You're already on the bench. We'll be in touch.",
    server: "Something went wrong on our side. Please try again.",
    tooMany: "Too many tries from this connection. Give it a few minutes.",
  },
  footer: {
    // Founding-partner endorsement line from the brand guardrails. Never type "by Heineken" as copy.
    partners: "Brought to you by Heineken, Marble Hospitality Group and G&G The Goosebumps Company",
    responsible: "Enjoy Heineken Responsibly. Not for sale to persons under the age of 18.",
    privacy: "Privacy Policy",
    terms: "Terms",
  },
  email: {
    subject: (firstName: string) => `You're on the bench, ${firstName}.`,
    preview: (reserve: string) => `Reserve No. ${reserve}. Stay warm.`,
  },
} as const;
