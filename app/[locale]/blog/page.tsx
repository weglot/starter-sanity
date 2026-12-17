import { tDynamicAll } from "@weglot/translate-react/dynamic";
import { getPosts } from "../../../sanity/queries";
import { formatDate, getLocale } from "../../../lib/server-locale";
import PostCard from "../../components/PostCard";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const [posts, locale] = await Promise.all([getPosts(), getLocale()]);
  const t = await tDynamicAll(posts.flatMap((p) => [p.title, p.excerpt || "", p.category || ""]));

  return (
    <>
      <section className="page-head">
        <div className="glow" />
        <div className="wrap">
          <span className="eyebrow">Blog</span>
          <h2>Product news, guides and customer stories</h2>
          <p className="lead">Every post is written once, in English, in Sanity. Switch language at the top of the page.</p>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap posts">
          {posts.map((p, i) => (
            <PostCard
              key={p.slug}
              index={i}
              slug={p.slug}
              title={t[i * 3]}
              excerpt={t[i * 3 + 1]}
              category={t[i * 3 + 2]}
              date={formatDate(p.publishedAt, locale)}
            />
          ))}
        </div>
      </section>
    </>
  );
}
