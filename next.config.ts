import type { NextConfig } from "next";
import { withWeglot } from "@weglot/translate-react/next";

const nextConfig: NextConfig = {
  // Keep the embedded Sanity Studio outside the language routes (otherwise /studio is a 404)
  async rewrites() {
    return [{ source: "/studio/:path*", destination: "/studio/:path*" }];
  },
  // Basic security headers on every page
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

// Reads the original language and the translation languages from your Weglot project,
// so adding a language in Weglot is enough: no code change, just rebuild.
// Optional override: WEGLOT_LOCALES=en,fr,es (original language first).
async function weglotLanguages(): Promise<{ source: string; targets: string[] }> {
  const override = process.env.WEGLOT_LOCALES;
  if (override) {
    const [source, ...targets] = override.split(",").map((l) => l.trim()).filter(Boolean);
    return { source, targets };
  }
  const key = process.env.WEGLOT_API_KEY || "";
  const res = await fetch(`https://api.weglot.com/project-settings?api_key=${encodeURIComponent(key)}`);
  if (!res.ok) throw new Error(`Could not read your Weglot project languages (${res.status}). Check WEGLOT_API_KEY.`);
  const data = await res.json();
  const targets = (data.languages || [])
    .filter((l: { enabled?: boolean }) => l.enabled !== false)
    .map((l: { custom_code?: string; language_to: string }) => l.custom_code || l.language_to);
  return { source: data.language_from, targets };
}

// Weglot scans everything in ./app at build time and translates the text it finds.
export default async function (): Promise<NextConfig> {
  const { source, targets } = await weglotLanguages();
  return await withWeglot(
    {
      ...nextConfig,
      // Makes the languages available to the site code (lib/i18n.ts)
      env: { NEXT_PUBLIC_SOURCE_LOCALE: source, NEXT_PUBLIC_LOCALES: [source, ...targets].join(",") },
      // Weglot writes its translation files to .next/<locale>.json during the build.
      // On Vercel, this makes sure those files are shipped with the server code.
    },
    { sourceRoot: "./app", localePersistence: { type: "path" } }
  );
}
