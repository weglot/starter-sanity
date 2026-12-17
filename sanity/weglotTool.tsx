"use client";
import { Box, Button, Card, Flex, Heading, Text } from "@sanity/ui";
import EarthGlobeIcon from "@sanity/icons/EarthGlobe";
import LaunchIcon from "@sanity/icons/Launch";
import type { Tool } from "sanity";

// A "Translations" tab in the Studio: editors see the languages of the site,
// open each translated page, and go to Weglot to review translations or tune the brand voice.
const LOCALES = (process.env.NEXT_PUBLIC_LOCALES || "en").split(",");
const SOURCE = process.env.NEXT_PUBLIC_SOURCE_LOCALE || LOCALES[0];
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const DASHBOARD = "https://dashboard.weglot.com/?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter";

function name(code: string) {
  try {
    return new Intl.DisplayNames(["en"], { type: "language" }).of(code) || code;
  } catch {
    return code;
  }
}

function WeglotTool() {
  const targets = LOCALES.filter((l) => l !== SOURCE);
  return (
    <Box style={{ maxWidth: 900, padding: 32 }}>
      <div style={{ display: "grid", gap: 28 }}>
        <div style={{ display: "grid", gap: 12 }}>
          <Heading>Translations</Heading>
          <Text muted>
            You write in {name(SOURCE)} only. Weglot translates every page into {targets.length} languages when it is
            published. No locale fields, no duplicate documents.
          </Text>
        </div>

        <Card radius={3} shadow={1} style={{ padding: 20 }}>
          <div style={{ display: "grid", gap: 16 }}>
            <Text weight="semibold">Your site in every language</Text>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
              {LOCALES.map((l) => (
                <Button
                  key={l}
                  as="a"
                  href={l === SOURCE ? `${SITE}/` : `${SITE}/${l}`}
                  target="_blank"
                  rel="noopener"
                  mode="ghost"
                  icon={EarthGlobeIcon}
                  text={`${name(l)}${l === SOURCE ? " (original)" : ""}`}
                />
              ))}
            </div>
          </div>
        </Card>

        <Card radius={3} shadow={1} tone="primary" style={{ padding: 20 }}>
          <Flex align="center" wrap="wrap" style={{ gap: 16 }}>
            <div style={{ display: "grid", gap: 12, flex: 1, minWidth: 260 }}>
              <Text weight="semibold">Review or edit a translation</Text>
              <Text muted>
                Open Weglot to correct a translation, set your brand voice and glossary, or add a language. Changes show
                up on the site without touching Sanity.
              </Text>
            </div>
            <Button as="a" href={DASHBOARD} target="_blank" rel="noopener" tone="primary" iconRight={LaunchIcon} text="Open Weglot" />
          </Flex>
        </Card>

        <Text muted>
          Published something new? Run npm run warm so every language is translated before your visitors arrive.
        </Text>
      </div>
    </Box>
  );
}

export const weglotTool = (): Tool => ({
  name: "translations",
  title: "Translations",
  icon: EarthGlobeIcon,
  component: WeglotTool,
});
