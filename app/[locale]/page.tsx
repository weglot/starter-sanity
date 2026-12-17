import LocalizedLink from "../components/LocalizedLink";
import Compare, { type Version } from "../components/Compare";
import { tDynamicAll } from "@weglot/translate-react/dynamic";
import PostCard from "../components/PostCard";
import PlanCard from "../components/PlanCard";
import CopyPrompt from "../components/CopyPrompt";
import { getHomePage, getPosts } from "../../sanity/queries";
import { formatDate, formatNumber, formatPrice, getLocale } from "../../lib/server-locale";
import { DEFAULT_LOCALE, LOCALES, SITE_URL, isRtl, toBcp47 } from "../../lib/i18n";
import { IS_OFFICIAL_DEMO, STARTER_URL } from "../../lib/site";

export const dynamic = "force-dynamic";

const ICON_COLORS = [
  ["rgba(139,92,246,.18)", "#c4b5fd"],
  ["rgba(236,72,153,.16)", "#f9a8d4"],
  ["rgba(34,211,238,.15)", "#67e8f9"],
  ["rgba(163,230,53,.15)", "#a3e635"],
  ["rgba(250,204,21,.15)", "#fde047"],
  ["rgba(255,255,255,.08)", "#ffffff"],
];

const prefix = (l: string) => (l === DEFAULT_LOCALE ? "" : `/${l}`);

export default async function HomePage() {
  const [home, posts, locale] = await Promise.all([getHomePage(), getPosts(), getLocale()]);

  if (!home) {
    return (
      <section className="section wrap">
        <p>No home page content yet. Create one in the Studio at /studio, or run npm run seed.</p>
      </section>
    );
  }

  const features = home.features || [];
  const plans = home.plans || [];
  const latest = posts.slice(0, 3);
  const showcase = posts[0];

  // Everything that comes from Sanity is translated at request time, in one batch.
  const texts = [
    home.badge, home.heroTitle, home.heroTitleEnd, home.heroSubtitle, home.ctaPrimary, home.ctaSecondary,
    home.insightTitle, home.insightText, home.finalTitle, home.finalSubtitle,
    ...features.flatMap((f) => [f.title, f.text]),
    ...plans.flatMap((p) => [p.name, p.cta, ...(p.features || [])]),
    ...latest.flatMap((p) => [p.title, p.excerpt || "", p.category || ""]),
  ];
  const t = await tDynamicAll(texts.map((x) => x || ""));
  const [badge, heroTitle, heroTitleEnd, heroSubtitle, ctaPrimary, ctaSecondary, insightTitle, insightText, finalTitle, finalSubtitle] = t;
  let i = 10;
  const tf = features.map(() => ({ title: t[i++], text: t[i++] }));
  const tpl = plans.map((p) => ({ name: t[i++], cta: t[i++], features: (p.features || []).map(() => t[i++]) }));
  const tp = latest.map(() => ({ title: t[i++], excerpt: t[i++], category: t[i++] }));

  // "How it works": the latest post, as written in Sanity and as translated by Weglot in each language.
  const targets = LOCALES.filter((l) => l !== DEFAULT_LOCALE);
  const versions: Version[] = showcase
    ? await Promise.all(
        targets.map(async (l) => {
          const [title, excerpt, cta] = await tDynamicAll([showcase.title, showcase.excerpt || "", "Read the article"], {
            locale: l,
          });
          return { locale: l, dir: isRtl(l) ? "rtl" : "ltr", url: `${new URL(SITE_URL).host}/${l}/blog/${showcase.slug}`, title, excerpt, cta };
        })
      )
    : [];

  const here = `${SITE_URL}${prefix(locale)}` || SITE_URL;

  return (
    <>
      <header className="hero">
        <div className="glow" />
        <div className="grid-bg" />
        <div className="wrap">
          <div className="badge">
            <span translate="no">NEW</span>
            {badge}
          </div>
          <h1>
            <span className="grad">{heroTitle}</span> {heroTitleEnd}
          </h1>
          <p className="sub">{heroSubtitle}</p>
          <div className="ctas">
            {IS_OFFICIAL_DEMO ? (
              // On the official demo, the main button leads to the starter itself.
              <a href={STARTER_URL} className="btn btn-w" target="_blank" rel="noopener">
                Go multilingual
              </a>
            ) : (
              <LocalizedLink href="/#pricing" className="btn btn-w">
                {ctaPrimary}
              </LocalizedLink>
            )}
            {IS_OFFICIAL_DEMO ? (
              <CopyPrompt />
            ) : (
              <LocalizedLink href="/blog" className="btn btn-g">
                {ctaSecondary}
              </LocalizedLink>
            )}
          </div>

          <div className="stage" id="product">
            <div className="chip c1">
              <span className="ico" style={{ background: "rgba(34,211,238,.15)", color: "#67e8f9" }}>W</span>
              <div>
                Translated by Weglot
                <small>Source: English, in Sanity</small>
              </div>
            </div>
            <div className="chip c2">
              <span className="ico" style={{ background: "rgba(163,230,53,.15)", color: "#a3e635" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
                </svg>
              </span>
              <div>
                <span className="ltr">{new URL(SITE_URL).host + (prefix(locale) || "/")}</span>
                <small>hreflang + sitemap</small>
              </div>
            </div>
            <div className="chip c3">
              <span className="ico" style={{ background: "rgba(236,72,153,.15)", color: "#f9a8d4" }}>S</span>
              <div>
                Edited in Sanity Studio
                <small>No locale fields, no duplicates</small>
              </div>
            </div>
            <div className="app">
              <div className="app-in">
                <div className="bar">
                  <i />
                  <i />
                  <i />
                  <span className="url">app.vantelo.com/insights</span>
                </div>
                <div className="dash">
                  <div className="side">
                    <div className="act">Insights</div>
                    <div>Calls</div>
                    <div>Tickets</div>
                    <div>Reviews</div>
                    <div>Roadmap</div>
                  </div>
                  <div className="main">
                    <h3>{insightTitle}</h3>
                    <p className="m">{insightText}</p>
                    <div className="kpis">
                      <div className="kpi">
                        <small>Conversations analysed</small>
                        <b>{formatNumber(12480, locale)}</b>
                        <em>+18%</em>
                      </div>
                      <div className="kpi">
                        <small>Feature requests</small>
                        <b>{formatNumber(342, locale)}</b>
                        <em>+9%</em>
                      </div>
                      <div className="kpi">
                        <small>Customer satisfaction</small>
                        <b>{new Intl.NumberFormat(toBcp47(locale), { style: "percent" }).format(0.94)}</b>
                        <em>+3</em>
                      </div>
                    </div>
                    <div className="chart">
                      <svg viewBox="0 0 600 150" preserveAspectRatio="none" aria-hidden="true">
                        <defs>
                          <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0" stopColor="#8b5cf6" stopOpacity=".55" />
                            <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path d="M0 120 C60 110 90 80 150 88 S250 50 310 62 S420 20 480 34 S560 18 600 10 L600 150 L0 150Z" fill="url(#g)" />
                        <path d="M0 120 C60 110 90 80 150 88 S250 50 310 62 S420 20 480 34 S560 18 600 10" fill="none" stroke="#c4b5fd" strokeWidth="2.5" />
                        <path d="M0 135 C80 130 140 118 220 120 S360 96 440 100 S560 78 600 72" fill="none" stroke="#22d3ee" strokeWidth="2" strokeDasharray="5 5" opacity=".7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="logos wrap">
        <div>Trusted by product teams shipping in more than 40 countries</div>
        <div className="row" translate="no">
          <span>Northwind</span>
          <span>Kairo</span>
          <span>Bluepeak</span>
          <span>Lumora</span>
          <span>Fieldset</span>
        </div>
      </div>

      {showcase ? (
        <section className="section">
          <div className="wrap center">
            <span className="eyebrow">How it works</span>
            <h2>
              Write it once in Sanity. <span className="grad">Ship it everywhere.</span>
            </h2>
            <p className="lead">
              Editors work in one language. Weglot translates your Sanity content and your code, with your brand voice and
              glossary. Below is a real post from Sanity, translated live.
            </p>
          </div>
          <div className="wrap">
            <div className="compare">
              <div className="panel">
                <div className="ph">
                  <span>Sanity Studio, blog post</span>
                  <span className="tag t-s">Source: English</span>
                </div>
                <div className="field">
                  <label>Title</label>
                  <div className="source" translate="no">{showcase.title}</div>
                </div>
                <div className="field">
                  <label>Excerpt</label>
                  <div className="source" translate="no">{showcase.excerpt}</div>
                </div>
                <div className="field">
                  <label>Language fields</label>
                  <div>None. One document, every language.</div>
                </div>
              </div>
              <div className="arrow">
                <span>W</span>
              </div>
              <Compare versions={versions} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="section tight">
        <div className="wrap">
          <span className="eyebrow">What you get</span>
          <h2>Everything a multilingual site needs</h2>
          <div className="feats">
            {features.map((_, k) => (
              <div className="feat" key={k}>
                <div className="ico" style={{ background: ICON_COLORS[k % 6][0], color: ICON_COLORS[k % 6][1] }}>
                  {String(k + 1).padStart(2, "0")}
                </div>
                <h5>{tf[k].title}</h5>
                <p>{tf[k].text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight" id="pricing">
        <div className="wrap center">
          <span className="eyebrow">Pricing</span>
          <h2>Local prices, in every language</h2>
          <p className="lead">Prices are stored once in Sanity and shown in the currency of each language.</p>
        </div>
        <div className="wrap">
          <div className="prices">
            {plans.map((p, k) => (
              <PlanCard key={k} name={tpl[k].name} price={formatPrice(p.price, locale)} features={tpl[k].features} cta={tpl[k].cta} highlighted={p.highlighted} />
            ))}
          </div>
          <p className="note">Demo prices with fixed exchange rates.</p>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap seo">
          <div>
            <span className="eyebrow">Search engines</span>
            <h2>Google sees every language</h2>
            <p className="lead">
              Each language has its own URL, its own canonical tag and a full set of hreflang links. Your French page ranks
              in France, your Japanese page in Japan.
            </p>
            <div className="checks">
              <div className="check">
                <b>&#10003;</b>One URL per language, served by Weglot
              </div>
              <div className="check">
                <b>&#10003;</b>hreflang and canonical tags on every page
              </div>
              <div className="check">
                <b>&#10003;</b>A multilingual sitemap in one line of code
              </div>
              <div className="check">
                <b>&#10003;</b>
                <span>
                  <code translate="no">{["npm", "run", "warm"].join(" ")}</code> translates new content before Google visits
                </span>
              </div>
            </div>
          </div>
          <div className="code" translate="no">
            <span className="c">&lt;!-- This page: {here} --&gt;</span>
            <br />
            &lt;<span className="k">link</span> rel=<span className="v">&quot;canonical&quot;</span> href=
            <span className="v">&quot;{here}&quot;</span>&gt;
            {LOCALES.map((l) => (
              <span key={l}>
                <br />
                &lt;<span className="k">link</span> hreflang=<span className="v">&quot;{l}&quot;</span> href=
                <span className="v">&quot;{SITE_URL + prefix(l)}&quot;</span>&gt;
              </span>
            ))}
            <br />
            &lt;<span className="k">link</span> hreflang=<span className="v">&quot;x-default&quot;</span> href=
            <span className="v">&quot;{SITE_URL}&quot;</span>&gt;
          </div>
        </div>
      </section>

      {latest.length ? (
        <section className="section tight">
          <div className="wrap">
            <span className="eyebrow">From the blog</span>
            <h2>Written in Sanity, read in every language</h2>
            <div className="posts">
              {latest.map((p, k) => (
                <PostCard key={p.slug} index={k} slug={p.slug} title={tp[k].title} excerpt={tp[k].excerpt} category={tp[k].category} date={formatDate(p.publishedAt, locale)} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <div className="final">
        <span className="eyebrow">Sanity + Next.js + Weglot</span>
        <h2>
          <span className="grad">{finalTitle}</span>
        </h2>
        <p className="lead">{finalSubtitle}</p>
        <div className="ctas">
          <a className="btn btn-w" href={STARTER_URL} target="_blank" rel="noopener">
            Get the code
          </a>
          <a className="btn btn-g" href="/studio">
            Open the Studio
          </a>
          <LocalizedLink className="btn btn-g" href="/blog">
            Read the blog
          </LocalizedLink>
        </div>
      </div>
    </>
  );
}

