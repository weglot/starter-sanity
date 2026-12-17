import { client } from "./client";

export type Feature = { title: string; text: string };
export type Plan = { name: string; price: number; features: string[]; cta: string; highlighted?: boolean };
export type HomePage = {
  badge: string;
  heroTitle: string;
  heroTitleEnd: string;
  heroSubtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  insightTitle: string;
  insightText: string;
  features: Feature[];
  plans: Plan[];
  finalTitle: string;
  finalSubtitle: string;
};
export type PostSummary = {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  category?: string;
};
export type Post = PostSummary & { body: any[] };

export const getHomePage = () =>
  client.fetch<HomePage | null>(
    `*[_type == "homePage"][0]{badge, heroTitle, heroTitleEnd, heroSubtitle, ctaPrimary, ctaSecondary, insightTitle, insightText,
      features[]{title, text}, plans[]{name, price, features, cta, highlighted}, finalTitle, finalSubtitle}`
  );

export const getPosts = () =>
  client.fetch<PostSummary[]>(
    `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){title, "slug": slug.current, excerpt, publishedAt, category}`
  );

export const getPost = (slug: string) =>
  client.fetch<Post | null>(
    `*[_type == "post" && slug.current == $slug][0]{title, "slug": slug.current, excerpt, publishedAt, category, body}`,
    { slug }
  );
