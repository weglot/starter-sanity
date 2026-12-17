// Site-wide switches, set in .env (or your host's environment variables).

// The "Live demo" bar at the top of every page. Set NEXT_PUBLIC_DEMO_BAR=false to remove it.
export const SHOW_DEMO_BAR = process.env.NEXT_PUBLIC_DEMO_BAR !== "false";

// "Translated by Weglot" in the footer. Set NEXT_PUBLIC_WEGLOT_CREDIT=false to remove it.
export const SHOW_WEGLOT_CREDIT = process.env.NEXT_PUBLIC_WEGLOT_CREDIT !== "false";

// Only on the official demo: a "Get this starter" link in the demo bar.
export const IS_OFFICIAL_DEMO = process.env.NEXT_PUBLIC_OFFICIAL_DEMO === "true";

// Where "Get this starter" and "Use this starter" point.
export const STARTER_URL =
  process.env.NEXT_PUBLIC_STARTER_URL ||
  "https://www.weglot.com/react?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter";

export const WEGLOT_CREDIT_URL =
  "https://www.weglot.com/react?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter";

// The prompt copied by "Copy the AI prompt" on the official demo. Kept here, outside app/,
// so Weglot does not translate it: AI coding tools work best with an English prompt.
export const AI_PROMPT =
  'Add Weglot to my Next.js + Sanity site so every page is served in several languages. ' +
  'Use the @weglot/translate-react package (0.4 or later) with localePersistence: { type: "path" } ' +
  "for one URL per language, hreflang tags and a multilingual sitemap. " +
  "Translate Sanity content with tDynamic, tDynamicAll and tDynamicHtml. " +
  "Keep the embedded Sanity Studio outside the language routes. " +
  "Follow the Weglot Sanity guide: https://developers.weglot.com/frameworks-and-ai/react/guides/sanity. " +
  "If I don't have a Weglot project key (it starts with pk_), tell me to create a free account at " +
  "https://auth.weglot.com/register/react?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter";
