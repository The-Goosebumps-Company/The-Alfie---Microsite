import { copy } from "@/copy";
import { Logo } from "./Shell";

// Kept compact so the first form field peeks in on a phone: it signals "this is quick".
export function Hero() {
  return (
    <header className="px-2 text-center">
      <Logo className="w-[168px]" />
      <p className="eyebrow mt-8 tracking-[0.2em] text-emerald">
        {copy.hero.eyebrow[0]}
        <br />
        {copy.hero.eyebrow[1]}
      </p>
      <h1 className="script-heading mt-3 text-[54px] text-forest">{copy.hero.headline}</h1>
      <p className="mt-2 whitespace-nowrap font-heading text-[13px] uppercase tracking-[0.08em] text-emerald">{copy.hero.bridge}</p>
      <p className="mx-auto mt-3 max-w-[22rem] text-[16px] leading-relaxed text-slate">{copy.hero.subhead}</p>
    </header>
  );
}
