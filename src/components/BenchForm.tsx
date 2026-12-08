"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { COUNTRY_CODES, FAN_TYPES, config, type FanType } from "@/config";
import { copy } from "@/copy";
import { register } from "@/lib/client/api";
import { suggestEmail } from "@/lib/emailTypos";
import { validateForm, type Errors, type FieldKey, type FormInput } from "@/lib/validate";
import { Hero } from "./Hero";
import { SportsTiles } from "./SportsTiles";
import { Success, type Reserve } from "./Success";

const ORDER: FieldKey[] = ["firstName", "surname", "email", "mobile", "smsOptIn", "privacyAccepted"];

function Label({ htmlFor, children }: { htmlFor?: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="field-label">
      {children}
    </label>
  );
}

const CHECK =
  "check mt-0.5 h-6 w-6 shrink-0 cursor-pointer rounded-[6px] border border-white/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-mint/60 aria-[invalid=true]:border-alert";

function ErrorText({ id, error }: { id: string; error?: string | null }) {
  return (
    <p id={id} aria-live="polite" className={`text-[14px] text-alert ${error ? "mt-2" : ""}`}>
      {error}
    </p>
  );
}

export function BenchForm({ src, box }: { src: string; box: string | null }) {
  const router = useRouter();
  const [v, setV] = useState<FormInput>({
    firstName: "",
    surname: "",
    email: "",
    countryCode: "+27",
    mobile: "",
    sports: [],
    fanType: null,
    emailOptIn: false,
    smsOptIn: false,
    privacyAccepted: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ reserve: Reserve; existing: boolean } | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  if (result) return <Success reserve={result.reserve} existing={result.existing} />;

  const set = <K extends keyof FormInput>(key: K, value: FormInput[K]) => {
    setV((prev) => ({ ...prev, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
    // Typing a number fixes "SMS needs a number".
    if (key === "mobile" && errors.smsOptIn) setErrors((e) => ({ ...e, smsOptIn: undefined }));
    if (key === "email") setNotice(null);
  };

  const message = (k: FieldKey) => {
    const e = errors[k];
    return e ? (e === "required" ? copy.errors.required : copy.errors[e]) : null;
  };

  const focusFirst = (errs: Errors) => {
    const first = ORDER.find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    setNotice(null);
    const check = validateForm(v);
    if (!check.data) {
      setErrors(check.errors);
      focusFirst(check.errors);
      return;
    }

    setBusy(true);
    try {
      const json = await register({ ...v, src, box, website: honeypot.current?.value ?? "" });
      if (json.ok && json.reserve) {
        setResult({ reserve: json.reserve, existing: !!json.existing });
        window.scrollTo({ top: 0 });
      } else if (json.ok) {
        setNotice(copy.errors.already);
      } else if (json.error === "age") {
        router.refresh();
      } else if (json.errors) {
        setErrors(json.errors);
        focusFirst(json.errors);
      } else {
        setServerError(json.error === "tooMany" ? copy.errors.tooMany : copy.errors.server);
      }
    } catch {
      setServerError(copy.errors.server);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Hero />

      {/* The green block, in the deck's signature gradient. */}
      <form ref={formRef} onSubmit={submit} noValidate className="panel mt-7 px-5 pb-8 pt-7">
        <div className="grid gap-6">
          <div>
            <Label htmlFor="firstName">{copy.form.firstName}</Label>
            <input id="firstName" name="firstName" autoComplete="given-name" value={v.firstName}
              onChange={(e) => set("firstName", e.target.value)} aria-invalid={!!errors.firstName}
              aria-describedby="firstName-error" className="field" />
            <ErrorText id="firstName-error" error={message("firstName")} />
          </div>

          <div>
            <Label htmlFor="surname">{copy.form.surname}</Label>
            <input id="surname" name="surname" autoComplete="family-name" value={v.surname}
              onChange={(e) => set("surname", e.target.value)} aria-invalid={!!errors.surname}
              aria-describedby="surname-error" className="field" />
            <ErrorText id="surname-error" error={message("surname")} />
          </div>

          <div>
            <Label htmlFor="email">{copy.form.email}</Label>
            <input id="email" name="email" type="email" inputMode="email" autoComplete="email"
              autoCapitalize="none" spellCheck={false} placeholder={copy.form.emailPlaceholder}
              value={v.email} onChange={(e) => { set("email", e.target.value); setSuggestion(null); }}
              onBlur={() => setSuggestion(suggestEmail(v.email.trim()))} aria-invalid={!!errors.email}
              aria-describedby="email-error" className="field" />
            <ErrorText id="email-error" error={message("email") ?? notice} />
            {suggestion && !errors.email && (
              <button type="button" onClick={() => { set("email", suggestion); setSuggestion(null); }}
                className="mt-1 min-h-11 text-left text-[15px] text-white underline decoration-mint underline-offset-4">
                {copy.errors.suggestion(suggestion)}
              </button>
            )}
          </div>

          <div>
            <Label htmlFor="mobile">{copy.form.mobile}</Label>
            <div className="flex gap-2">
              <select aria-label={copy.form.countryCode} value={v.countryCode}
                onChange={(e) => set("countryCode", e.target.value)}
                className="field w-[104px] shrink-0 px-2 text-[15px] [&>option]:text-ink">
                {COUNTRY_CODES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
              </select>
              <input id="mobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel-national"
                placeholder={copy.form.mobilePlaceholder} value={v.mobile}
                onChange={(e) => set("mobile", e.target.value)} aria-invalid={!!errors.mobile}
                aria-describedby="mobile-error" className="field" />
            </div>
            <ErrorText id="mobile-error" error={message("mobile")} />
          </div>

          <SportsTiles value={v.sports} onChange={(next) => set("sports", next)} />

          <fieldset>
            <legend className="mb-4 w-full text-center">
              <span className="script-heading block">{copy.fanSection.heading}</span>
              <span className="mt-1 block text-[13px] text-white/55">{copy.form.fanOptional}</span>
            </legend>
            <div className="grid gap-2">
              {FAN_TYPES.map((f: FanType, i) => {
                const on = v.fanType === f;
                return (
                  <button key={f} type="button" aria-pressed={on} onClick={() => set("fanType", on ? null : f)}
                    className={`flex items-start gap-3 rounded-[12px] border px-4 py-3.5 text-left transition ${
                      on ? "border-mint bg-white/10" : "border-white/25 hover:border-white/60"
                    }`}>
                    <span aria-hidden className={`w-6 shrink-0 font-script text-[26px] leading-none ${on ? "text-mint" : "text-white/80"}`}>
                      {i + 1}.
                    </span>
                    <span>
                      <span className="block font-heading text-[17px] uppercase leading-tight tracking-[0.08em] text-white">
                        {copy.fanTypes[f].title}
                      </span>
                      <span className={`mt-1 block text-[14px] leading-snug ${on ? "text-mint" : "text-white/70"}`}>{copy.fanTypes[f].line}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Marketing consent (POPIA s69): optional, unticked, one box per channel. */}
          <fieldset>
            <legend className="field-label mb-1">{copy.form.updatesHeading}</legend>
            <p className="text-[14px] leading-snug text-white/75">{copy.form.updatesBody}</p>
            <div className="mt-2 flex gap-6">
              <label className="flex min-h-12 cursor-pointer items-center gap-3">
                <input type="checkbox" name="emailOptIn" checked={v.emailOptIn}
                  onChange={(e) => set("emailOptIn", e.target.checked)} className={CHECK} />
                <span className="text-[15px] text-white">{copy.form.emailOptIn}</span>
              </label>
              <label className="flex min-h-12 cursor-pointer items-center gap-3">
                <input type="checkbox" name="smsOptIn" checked={v.smsOptIn}
                  onChange={(e) => set("smsOptIn", e.target.checked)} aria-invalid={!!errors.smsOptIn}
                  aria-describedby="smsOptIn-error" className={CHECK} />
                <span className="text-[15px] text-white">{copy.form.smsOptIn}</span>
              </label>
            </div>
            <ErrorText id="smsOptIn-error" error={message("smsOptIn")} />
            <p className="mt-1 text-[12px] text-white/55">{copy.form.updatesNote}</p>
          </fieldset>

          {/* Honeypot: hidden from people and screen readers. */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>Website<input ref={honeypot} name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>

          {/* Processing consent (POPIA): required, and kept separate from marketing. */}
          <div className="border-t border-white/15 pt-5">
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" name="privacyAccepted" checked={v.privacyAccepted}
                onChange={(e) => set("privacyAccepted", e.target.checked)} aria-invalid={!!errors.privacyAccepted}
                aria-describedby="privacyAccepted-error" className={CHECK} />
              <span className="text-[14px] leading-snug text-white/90">
                {copy.form.privacyBefore}
                <Link href={config.privacyUrl} className="text-white underline decoration-mint/60 underline-offset-2">{copy.form.privacyLink}</Link>
                {copy.form.privacyAfter}
              </span>
            </label>
            <ErrorText id="privacyAccepted-error" error={message("privacyAccepted")} />
            <p className="mt-4 text-[12px] leading-relaxed text-white/60">
              {copy.form.popia} {copy.form.termsBefore}
              <Link href={config.termsUrl} className="text-white/85 underline decoration-mint/60 underline-offset-2">{copy.form.termsLink}</Link>
              {copy.form.termsAfter}
            </p>
          </div>

          {serverError && <p role="alert" className="text-[14px] text-alert">{serverError}</p>}

          <button type="submit" disabled={busy} aria-busy={busy} className="btn">
            {busy ? copy.form.loading : copy.form.button}
          </button>
        </div>
      </form>
    </>
  );
}
