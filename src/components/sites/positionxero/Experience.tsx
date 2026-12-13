import { menus } from "./content";
import { Story } from "./Story";
import { Agency, Closing } from "./Agency";
import Motion from "./Motion";

const chapters = [
  "Demand",
  "Proof",
  "Position zero",
  "Calculator",
  "Method",
  "Services",
];

function Navigation() {
  const [primary, directory, networks] = menus;
  return (
    <>
      <a href="#main" className="bypass">
        Skip to content
      </a>
      <header id="masthead">
        <a
          aria-label="Position Xero home"
          href={directory[0][1]}
          className="brand"
        >
          POSITION&nbsp;XERO
        </a>
        <nav aria-label="Primary">
          {primary.map(([text, url]) => (
            <a key={url} href={url}>
              {text}
            </a>
          ))}
        </nav>
        <a
          className="pill"
          href={directory.at(-1)![1]}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp us
        </a>
        <button
          type="button"
          aria-expanded="false"
          aria-controls="directory"
          aria-label="Open menu"
        />
      </header>
      <aside id="directory" aria-label="Site menu">
        <div data-lenis-prevent="">
          <nav aria-label="Menu">
            {directory.map(([text, url]) => (
              <a
                key={text}
                href={url}
                target={url.startsWith("https://wa.me") ? "_blank" : undefined}
                rel="noreferrer"
              >
                {text}
              </a>
            ))}
          </nav>
          <nav aria-label="Social">
            {networks.map(([text, url]) => (
              <a
                key={text}
                href={url}
                target={text === "Blog" ? undefined : "_blank"}
                rel="noreferrer"
              >
                {text}
              </a>
            ))}
          </nav>
        </div>
      </aside>
      <nav id="chapters" aria-label="Experience chapters" data-hidden="true">
        {chapters.map((name) => (
          <button key={name} type="button">
            {name}
            <span aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        ))}
      </nav>
    </>
  );
}

export default function Experience() {
  return (
    <>
      <div id="loading" aria-hidden="true">
        <canvas />
        <span>Web development &amp; SEO for service businesses.</span>
      </div>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <button type="button" className="bypass" id="reading" hidden>
          Read without animation
        </button>
        <Story />
        <Agency />
      </main>
      <Closing />
      <Motion />
    </>
  );
}
