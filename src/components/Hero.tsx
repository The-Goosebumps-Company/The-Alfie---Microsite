import { copy } from "@/copy";
import { Logo } from "./Shell";

// Deliberately bare: logo, where and when, one headline. The form starts right after.
export function Hero() {
  return (
    <header className="px-2 text-center">
      <Logo className="w-[160px]" />
      <p className="eyebrow mt-9 tracking-[0.22em] text-white/60">{copy.hero.eyebrow}</p>
      <h1 className="script-heading mt-3">
        {copy.hero.headline.map((line) => (
          <span key={line} className="block whitespace-nowrap">{line}</span>
        ))}
      </h1>
    </header>
  );
}
