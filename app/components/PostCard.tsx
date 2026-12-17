import LocalizedLink from "./LocalizedLink";

type Props = { index: number; slug: string; title: string; excerpt: string; date: string; category?: string };

// Blog card. "Read the article" sits here, outside the list loop, so Weglot translates it.
export default function PostCard({ index, slug, title, excerpt, date, category }: Props) {
  return (
    <LocalizedLink href={`/blog/${slug}`} className="post">
      <div className={`cover cover-${index % 3}`} />
      <div className="post-body">
        <div className="meta">
          {category ? <span className="tag">{category}</span> : null}
          <time>{date}</time>
        </div>
        <h3>{title}</h3>
        <p>{excerpt}</p>
        <span className="more">Read the article</span>
      </div>
    </LocalizedLink>
  );
}
