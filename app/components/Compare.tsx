"use client";
import { useState } from "react";

export type Version = { locale: string; dir: "ltr" | "rtl"; url: string; title: string; excerpt: string; cta: string };

// Right panel of "How it works": the same Sanity post, translated by Weglot, one tab per language.
export default function Compare({ versions }: { versions: Version[] }) {
  const [current, setCurrent] = useState(0);
  const v = versions[current];
  if (!v) return null;
  return (
    <div className="panel out">
      <div className="ph">
        <span className="outurl">{v.url}</span>
        <span className="tag t-w">Weglot</span>
      </div>
      <div className="tabs" translate="no">
        {versions.map((x, i) => (
          <button key={x.locale} className={i === current ? "tab on" : "tab"} onClick={() => setCurrent(i)}>
            {x.locale.toUpperCase()}
          </button>
        ))}
      </div>
      <div dir={v.dir} lang={v.locale} translate="no">
        <h4>{v.title}</h4>
        <p>{v.excerpt}</p>
        <span className="cta">{v.cta}</span>
      </div>
    </div>
  );
}
