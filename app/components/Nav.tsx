import LocalizedLink from "./LocalizedLink";
import LanguageMenu from "./LanguageMenu";
import { IS_OFFICIAL_DEMO } from "../../lib/site";

export default function Nav() {
  return (
    <nav className="nav">
      <div className="wrap">
        <LocalizedLink href="/" className="logo" translate="no">
          <i />
          Vantelo
        </LocalizedLink>
        <div className="links">
          <LocalizedLink href="/#product">Product</LocalizedLink>
          <LocalizedLink href="/#pricing">Pricing</LocalizedLink>
          <LocalizedLink href="/blog">Blog</LocalizedLink>
          <a href="/studio">Studio</a>
        </div>
        <div className="navright">
          <LanguageMenu />
          {/* On the official demo, the starter is offered in the top bar and the hero, not here */}
          {IS_OFFICIAL_DEMO ? null : (
            <LocalizedLink href="/#pricing" className="btn btn-w">
              Start free
            </LocalizedLink>
          )}
        </div>
      </div>
    </nav>
  );
}
