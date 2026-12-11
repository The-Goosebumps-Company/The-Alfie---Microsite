// PREVIEW_MODE=1 (set on the team preview deployment): the full flow works but nothing is saved.
// Remove it once Supabase is connected for launch.
// The static (GitHub Pages) site is a preview until the Google Sheet is connected (config.sheetsUrl).
import { config } from "@/config";

export const isPreviewMode =
  process.env.PREVIEW_MODE === "1" || (process.env.NEXT_PUBLIC_STATIC_DEMO === "1" && !config.sheetsUrl);
