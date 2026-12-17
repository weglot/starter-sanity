import type { Metadata } from "next";
import LocalizedLink from "../../../components/LocalizedLink";
import { notFound } from "next/navigation";
import { tDynamicAll, tDynamicHtml } from "@weglot/translate-react/dynamic";
import { getPost } from "../../../../sanity/queries";
import { richTextToHtml, safeHtml } from "../../../components/richText";
import { formatDate, getLocale } from "../../../../lib/server-locale";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

// Translated page title and description for search engines and browser tabs.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const [title, description] = await tDynamicAll([post.title, post.excerpt || ""]);
  return { title: `${title} | Vantelo`, description };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const locale = await getLocale();
  const [title, excerpt, category] = await tDynamicAll([post.title, post.excerpt || "", post.category || ""]);
  const bodyHtml = safeHtml(await tDynamicHtml(richTextToHtml(post.body)));

  return (
    <article className="article">
      <LocalizedLink href="/blog" className="back">
        Back to the blog
      </LocalizedLink>
      <div className="meta" style={{ marginTop: 24 }}>
        {category ? <span className="tag">{category}</span> : null}
        <time>{formatDate(post.publishedAt, locale)}</time>
      </div>
      <h1>{title}</h1>
      <p className="lead">{excerpt}</p>
      <div className={`cover cover-${post.slug.length % 3}`} />
      <div className="prose" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </article>
  );
}
