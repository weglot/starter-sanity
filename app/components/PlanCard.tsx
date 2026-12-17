import LocalizedLink from "./LocalizedLink";

type Props = { name: string; price: string; features: string[]; cta: string; highlighted?: boolean };

// Pricing card. "per seat, per month" sits here, outside the list loop, so Weglot translates it.
export default function PlanCard({ name, price, features, cta, highlighted }: Props) {
  return (
    <div className={highlighted ? "price pop" : "price"}>
      <h6>{name}</h6>
      <span className="amt">{price}</span>
      <div className="per">per seat, per month</div>
      <ul>
        {features.map((f, j) => (
          <li key={j}>{f}</li>
        ))}
      </ul>
      <LocalizedLink href="/#pricing" className={highlighted ? "btn btn-w" : "btn btn-g"}>
        {cta}
      </LocalizedLink>
    </div>
  );
}
