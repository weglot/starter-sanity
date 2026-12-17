import { SHOW_WEGLOT_CREDIT, WEGLOT_CREDIT_URL } from "../../lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>Vantelo is a fictional product built to demo Weglot on a Sanity website.</span>
        {SHOW_WEGLOT_CREDIT ? (
          <span>
            Content in Sanity. Translated by{" "}
            <a href={WEGLOT_CREDIT_URL} target="_blank" rel="noopener">
              Weglot
            </a>
            .
          </span>
        ) : null}
      </div>
    </footer>
  );
}
