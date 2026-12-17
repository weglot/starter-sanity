import { getSitemapEntries } from "@weglot/translate-react/react/next";
import { getPosts } from "../sanity/queries";
import { SITE_URL } from "../lib/i18n";

export const dynamic = "force-dynamic";

// Weglot 0.4 builds the multilingual sitemap: every page in every language.
export default async function sitemap() {
  const posts = await getPosts();
  return getSitemapEntries(["/", "/blog", ...posts.map((p) => `/blog/${p.slug}`)], { siteUrl: SITE_URL });
}
