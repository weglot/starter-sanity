import { IS_OFFICIAL_DEMO, STARTER_URL } from "../../lib/site";

// A thin bar at the top that explains the demo. Languages are switched from the header menu.
// Remove it with NEXT_PUBLIC_DEMO_BAR=false.
export default function DemoBar() {
  return (
    <div className="demobar">
      <div className="wrap">
        <div className="msg">
          <i className="dot" />
          <span>Multilingual demo, powered by Weglot</span>
        </div>
        {IS_OFFICIAL_DEMO ? (
          <a className="getstarter" href={STARTER_URL} target="_blank" rel="noopener">
            Get this starter
          </a>
        ) : null}
      </div>
    </div>
  );
}
