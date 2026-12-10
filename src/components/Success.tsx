"use client";

// After joining: a waitlist confirmation, not a ticket or booking. Invitations to book are
// emailed only to guests who get the call-up, so nothing here can be used to get in.
import { config } from "@/config";
import { copy } from "@/copy";
import { backToKickOff } from "@/lib/client/api";
import { asset } from "@/lib/staticDemo";
import { Logo } from "./Shell";

// The Instagram glyph, drawn to Meta's shape in a single colour (white). Not to be altered,
// recoloured into a gradient, or combined with our own logo.
function InstagramGlyph() {
  return (
    <svg aria-label="Instagram" role="img" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-white" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

export type Reserve = { number: string; firstName: string };

function Star() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-white">
      <path fill="currentColor" d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.6l-6 3.3 1.3-6.7-5-4.7 6.8-.8z" />
    </svg>
  );
}

export function Success({ reserve, existing }: { reserve: Reserve; existing: boolean }) {
  const s = copy.success;
  return (
    <section className="text-center" aria-live="polite">
      <Logo />
      {existing && <p className="eyebrow mt-10 text-mint">{copy.errors.already}</p>}
      <h1 className={`script-heading ${existing ? "mt-4" : "mt-10"} `}>{s.heading(reserve.firstName)}</h1>
      <p className="mx-auto mt-4 max-w-[21rem] text-[17px] leading-relaxed text-white/75">{s.body}</p>

      <div className="panel rise-in mt-9 px-6 pb-7 pt-8 text-left">
        <div className="text-center">
          <p className="eyebrow text-mint">{s.reserveLabel}</p>
          <p className="mt-1 font-body text-[56px] font-normal leading-none tracking-[0.08em]">{reserve.number}</p>
          <p className="mt-3 text-[13px] text-white/60">{s.reserveNote}</p>
        </div>

        <div aria-hidden className="my-7 h-px bg-white/15" />

        <h2 className="script-heading">{s.nextHeading}</h2>
        <ol className="mt-4 grid gap-4">
          {s.steps.map((step, i) => (
            <li key={step.title} className="flex gap-3">
              <span aria-hidden className="w-6 shrink-0 font-script text-[26px] leading-none text-mint">
                {i + 1}.
              </span>
              <span>
                <span className="block font-heading text-[17px] uppercase leading-tight tracking-[0.08em]">{step.title}</span>
                <span className="mt-1 block text-[14px] leading-snug text-white/75">{step.line}</span>
              </span>
            </li>
          ))}
        </ol>

        <p className="mt-7 border-t border-white/15 pt-5 text-center text-[13px] leading-relaxed text-white/60">{s.disclaimer}</p>
      </div>

      <a
        href={config.socialUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="panel mt-6 flex items-center gap-4 px-4 py-3.5 text-left transition hover:border-white/30"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/brand/alfie-social-icon.png")} alt="" width={52} height={52} className="h-[52px] w-[52px] shrink-0 rounded-full ring-1 ring-white/25" />
        <span className="min-w-0 flex-1">
          <span className="block font-heading text-[19px] leading-tight tracking-[0.04em] text-white">{s.follow.handle}</span>
          <span className="mt-0.5 block text-[13px] text-white/60">{s.follow.line}</span>
        </span>
        <InstagramGlyph />
      </a>

      {/* A full reset: clears the form and the age pass and returns to the age gate. */}
      <div className="mt-8 flex justify-start">
        <button
          type="button"
          onClick={backToKickOff}
          className="inline-flex min-h-11 items-center gap-2 text-[12px] text-white/75 underline-offset-4 hover:text-white hover:underline"
        >
          <Star />
          {s.restart}
        </button>
      </div>
    </section>
  );
}
