// Form validation shared by the browser (instant feedback) and the server (the real check).
import { COUNTRY_CODES, FAN_TYPES, MAX_SPORTS, type FanType } from "@/config";
import { cleanSports } from "./sports";
import { toE164 } from "./phone";

export type FormInput = {
  firstName: string;
  surname: string;
  email: string;
  countryCode: string;
  mobile: string;
  sports: string[];
  fanType: string | null;
  emailOptIn: boolean;
  smsOptIn: boolean;
  /** POPIA: agreement to the privacy notice for running The Bench. Required. */
  privacyAccepted: boolean;
};

export type FieldKey = "firstName" | "surname" | "email" | "mobile" | "smsOptIn" | "privacyAccepted";
export type FieldError = "required" | "email" | "mobile" | "name" | "smsMobile" | "consent";
export type Errors = Partial<Record<FieldKey, FieldError>>;

export type CleanForm = {
  firstName: string;
  surname: string;
  email: string;
  mobile: string | null;
  sports: string[];
  fanType: FanType | null;
  emailOptIn: boolean;
  smsOptIn: boolean;
};

const NAME = /^[\p{L}\p{M}][\p{L}\p{M}' .\-’]{0,59}$/u;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function tidyName(v: unknown): string {
  return typeof v === "string" ? v.trim().replace(/\s+/g, " ") : "";
}

export function validateForm(input: Partial<FormInput>): { errors: Errors; data?: CleanForm } {
  const errors: Errors = {};

  const firstName = tidyName(input.firstName);
  const surname = tidyName(input.surname);
  if (!firstName) errors.firstName = "required";
  else if (!NAME.test(firstName)) errors.firstName = "name";
  if (!surname) errors.surname = "required";
  else if (!NAME.test(surname)) errors.surname = "name";

  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  if (!email) errors.email = "required";
  else if (email.length > 254 || !EMAIL.test(email)) errors.email = "email";

  let mobile: string | null = null;
  const rawMobile = typeof input.mobile === "string" ? input.mobile.trim() : "";
  if (rawMobile) {
    const cc = COUNTRY_CODES.some((c) => c.code === input.countryCode) ? input.countryCode! : "+27";
    mobile = toE164(cc, rawMobile);
    if (!mobile) errors.mobile = "mobile";
  }

  const sports = cleanSports(Array.isArray(input.sports) ? input.sports : []).slice(0, MAX_SPORTS);
  const fanType = FAN_TYPES.find((f) => f === input.fanType) ?? null;

  // SMS updates need a number to send to.
  const smsOptIn = input.smsOptIn === true;
  if (smsOptIn && !rawMobile) errors.smsOptIn = "smsMobile";
  // POPIA: nobody joins without agreeing to how their details are used.
  if (input.privacyAccepted !== true) errors.privacyAccepted = "consent";

  if (Object.keys(errors).length) return { errors };
  return {
    errors,
    data: {
      firstName,
      surname,
      email,
      mobile,
      sports,
      fanType,
      emailOptIn: input.emailOptIn === true,
      smsOptIn: smsOptIn && mobile !== null,
    },
  };
}
