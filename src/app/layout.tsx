import type { Metadata, Viewport } from "next";
import { bodyFont, headingFont, scriptFont } from "@/fonts";
import { isPreviewMode } from "@/lib/previewMode";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Bench · The Alfie, A Luxury Sporting House",
  description: "Join The Bench, the reserves list for a seat at The Alfie, Melrose Arch.",
  // Keep the team preview out of search results.
  ...(isPreviewMode ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#003a2a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${scriptFont.variable} ${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        {isPreviewMode && (
          <div className="bg-ink py-2 text-center font-body text-[10px] font-medium uppercase tracking-[0.18em] text-mint">
            Preview · sign-ups aren’t saved
          </div>
        )}
        {children}
      </body>
    </html>
  );
}
