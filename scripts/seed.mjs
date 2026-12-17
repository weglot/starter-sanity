// Loads the demo content (Vantelo, a fictional SaaS) into your Sanity project.
// Run with: npm run seed  (needs NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_TOKEN in .env)
// Everything is written in English only: Weglot translates it on the site.
import { createClient } from "@sanity/client";
import { readFileSync, existsSync } from "node:fs";

if (existsSync(".env")) {
  for (const line of readFileSync(".env", "utf8").split("\n")) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
  }
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-01-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

let k = 0;
const key = () => `k${(k++).toString(36)}`;
const span = (text, marks = []) => ({ _type: "span", _key: key(), text, marks });
const p = (...parts) => ({
  _type: "block",
  _key: key(),
  style: "normal",
  markDefs: [],
  children: parts.map((x) => (typeof x === "string" ? span(x) : span(x.b, ["strong"]))),
});
const h2 = (text) => ({ ...p(text), style: "h2" });
const li = (text) => ({ ...p(text), listItem: "bullet", level: 1 });

const docs = [
  {
    _id: "homePage",
    _type: "homePage",
    badge: "AI insights from every customer call",
    heroTitle: "Know what your customers want",
    heroTitleEnd: "before they ask.",
    heroSubtitle: "Vantelo is a fictional product built to show what a Sanity site looks like in 6 languages. Try the language menu above.",
    ctaPrimary: "Start free trial",
    ctaSecondary: "Read the blog",
    insightTitle: "This week's top insight",
    insightText: "Customers in Germany and Japan ask for offline mode three times more than last month.",
    features: [
      { _key: key(), title: "No translation files", text: "Text in your components is translated at build time. No t() calls everywhere, no key files to maintain." },
      { _key: key(), title: "Sanity content, translated", text: "Titles, rich text and SEO fields are translated at request time. No locale fields, no duplicate documents." },
      { _key: key(), title: "SEO built in", text: "One URL per language, hreflang and canonical tags, and a multilingual sitemap, all handled by Weglot." },
      { _key: key(), title: "Languages from your dashboard", text: "Add Japanese in your Weglot project, redeploy, and the site speaks Japanese. The code never changes." },
      { _key: key(), title: "Right-to-left ready", text: "Arabic and Hebrew flip the layout automatically. Prices, numbers and dates follow each language." },
      { _key: key(), title: "Your brand voice, everywhere", text: "Weglot applies your tone and glossary to every page, and your team can review any translation." },
    ],
    plans: [
      { _key: key(), name: "Starter", price: 0, cta: "Get started", highlighted: false, features: ["1,000 conversations per month", "3 integrations", "Community support"] },
      { _key: key(), name: "Growth", price: 29, cta: "Start free trial", highlighted: true, features: ["Unlimited conversations", "AI weekly digest", "All integrations"] },
      { _key: key(), name: "Scale", price: 79, cta: "Contact sales", highlighted: false, features: ["Single sign-on and audit logs", "Custom AI models", "A dedicated success manager"] },
    ],
    finalTitle: "Your Sanity site, in every language.",
    finalSubtitle: "Clone the starter, add your Weglot key, deploy. Your site speaks six languages before your coffee gets cold.",
  },
  {
    _id: "post-offline-mode",
    _type: "post",
    title: "Offline mode is here",
    slug: { _type: "slug", current: "offline-mode" },
    category: "Product",
    publishedAt: "2026-12-10T09:00:00Z",
    excerpt: "Capture insights on the road. Everything syncs the moment you are back online.",
    body: [
      p("Our customers do not only work at their desks. They visit stores, meet clients and travel between offices. Starting today, Vantelo works without a connection."),
      h2("What you can do offline"),
      li("Record and tag customer calls"),
      li("Write notes and link them to a feature request"),
      li("Browse the insights you opened in the last seven days"),
      p("When your device is back online, ", { b: "everything syncs in a few seconds" }, ", and your team sees your notes right away."),
      h2("Available on every plan"),
      p("Offline mode is included in every plan, including Starter. Update the mobile app to get it."),
    ],
  },
  {
    _id: "post-japan-launch",
    _type: "post",
    title: "How Kairo launched in Japan in two weeks",
    slug: { _type: "slug", current: "kairo-japan-launch" },
    category: "Customers",
    publishedAt: "2026-12-03T09:00:00Z",
    excerpt: "Kairo used Vantelo to learn what Japanese customers expected, then shipped a localized product in fourteen days.",
    body: [
      p("Kairo is a scheduling tool for clinics. When the team decided to launch in Japan, they had no local office and no Japanese speaker on the product team."),
      h2("Listening before building"),
      p("They connected their support inbox and sales calls to Vantelo. In one week, the weekly digest showed three clear needs: shared calendars, invoices in yen and a polite, formal tone in every message."),
      h2("Shipping fast"),
      p("The team built the two missing features, translated the website with Weglot and adjusted the tone in their brand voice settings. ", { b: "Fourteen days later" }, ", the first Japanese clinics signed up."),
      p("Today, Japan is Kairo's fastest growing market."),
    ],
  },
  {
    _id: "post-multilingual-sanity",
    _type: "post",
    title: "A multilingual Sanity site without locale fields",
    slug: { _type: "slug", current: "multilingual-sanity-without-locale-fields" },
    category: "Guides",
    publishedAt: "2026-11-26T09:00:00Z",
    excerpt: "Why we write every page once in English, and let Weglot serve it in every language with proper SEO.",
    body: [
      p("Most multilingual Sanity setups duplicate documents or add a field per language. It works, but every new language multiplies the work of your editors."),
      h2("One document, every language"),
      p("On this site, editors write each page once. Weglot translates the content when a visitor opens the page, and keeps the translations in memory so pages stay fast."),
      h2("SEO stays clean"),
      p("Each language has its own URL, such as /fr or /ja, with hreflang and canonical tags. Search engines index every version, and the sitemap lists them all."),
      p("To translate new content before anyone visits it, run ", { b: "npm run warm" }, " after publishing."),
    ],
  },
];

// Content of the previous demo (Lumen Coffee), removed if it is still there.
const old = ["post-ethiopia", "post-brew-guide", "post-subscription", "page-about"];

const tx = client.transaction();
for (const doc of docs) tx.createOrReplace(doc);
for (const id of old) tx.delete(id);
const res = await tx.commit();
console.log(`Loaded ${docs.length} documents into Sanity (transaction ${res.transactionId}).`);
