import Image from "next/image";
import Link from "next/link";
import { config } from "@/config";
import { copy } from "@/copy";
import { asset } from "@/lib/staticDemo";

// Official founding-partner lock-up (Heineken ★ × Marble Hospitality Group × G&G), used as the
// sign-off at the foot of every screen, per the brand guardrails: The Alfie is the hero, the
// founding partners sign it off together. Use the supplied file as-is; never rebuild it.
function FoundingPartners() {
  return (
    <div className="mb-8">
      <Image
        src={asset("/brand/founding-partners-green.png")}
        alt="Founding partners: Heineken, Marble Hospitality Group and G&G The Goosebumps Company"
        width={1600}
        height={130}
        loading="eager"
        className="mx-auto h-auto w-[300px] max-w-full"
      />
      <p className="mx-auto mt-3 max-w-[18rem] text-[11px] leading-snug text-forest/80">{copy.footer.partners}</p>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-12 text-center font-body text-[12px] leading-relaxed text-slate">
      <FoundingPartners />
      <p>{copy.footer.responsible}</p>
      <p className="mt-2">
        <Link href={config.privacyUrl} className="underline decoration-forest/30 underline-offset-4 hover:text-forest">
          {copy.footer.privacy}
        </Link>
        <span className="mx-2 text-forest/40">·</span>
        <Link href={config.termsUrl} className="underline decoration-forest/30 underline-offset-4 hover:text-forest">
          {copy.footer.terms}
        </Link>
      </p>
    </footer>
  );
}

// The brand introduction on every screen: the standalone The Alfie identity (ALSH stacked).
// Sized so "A LUXURY SPORTING HOUSE" stays legible on a phone.
export function Logo({ className = "w-[184px]" }: { className?: string }) {
  return (
    <Image
      src={asset("/brand/alfie-alsh-stacked-green.svg")}
      alt="The Alfie, A Luxury Sporting House"
      width={1576}
      height={1382}
      priority
      className={`mx-auto h-auto ${className}`}
    />
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-ivory">
      <div className="mx-auto flex min-h-dvh max-w-[30rem] flex-col px-5 pb-8 pt-8">
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
