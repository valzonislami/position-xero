import { Calculator } from "./Calculator";
import { work, news, services, menus } from "./content";

const packages = menus[0][0][1];
const partner = work[0].href;

// Each duration is expressed in viewport heights. The timeline measures the
// resulting anchors after resize so snapping and WebGL use the same scale.
const durations = {
  kv: 1,
  works_intro: 2.6,
  works: 6.3,
  works_outro: 1.4,
  mission_in: 1,
  mission: 2.1,
  calc: 2.6,
  vision: 1.8,
  vision_out: 1.5,
  service_in: 1,
  service: 4.5,
  cognexa: 1.9,
};

function Opening() {
  return (
    <>
      <section id="pitch" aria-label="Introduction">
        <span className="eyeline">Specialists in</span>
        <h1>
          Web design <em>and SEO.</em>
        </h1>
        <p>
          Websites that bring in enquiries, and search work that gets you found.
        </p>
        <a className="pill" href={packages}>
          See the packages
        </a>
      </section>
      <aside id="bulletin" aria-label="Latest news">
        <h2>News</h2>
        {news.map(({ date, title, href }) => (
          <div key={href}>
            <time dateTime={date.replace(/[ .]/g, "-")}>{date}</time>
            <a href={href}>{title}</a>
          </div>
        ))}
      </aside>
      <span id="cue" aria-hidden="true">
        Scroll to explore
      </span>
      <section id="promise">
        <h2>
          Web design and SEO <em>for South African businesses</em>
        </h2>
        <p>
          For South African service businesses: websites that turn visitors into
          enquiries, and SEO that gets you found on Google and in AI answers.
          Ads for leads sooner.
        </p>
        <ul>
          {["Web development", "Search & AI visibility", "Lead systems"].map(
            (s) => (
              <li key={s}>{s}</li>
            ),
          )}
        </ul>
        <p>
          Position zero is the answer above the answers: the snippet Google
          reads out, the source ChatGPT names.
        </p>
        <a className="pill" href={packages}>
          Your website built free: see the packages
        </a>
      </section>
      <section id="question" aria-label="Local search">
        <p>
          Right now, someone within 16 km of you is searching for exactly what
          you do.
        </p>
        <p>They’ll call whoever looks like the answer.</p>
        <p>
          Today that’s an ad, a map pin, and increasingly a sentence an AI wrote
          about your competitor.
        </p>
        <strong>Position zero is where that decision gets made</strong>
      </section>
    </>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" aria-label="Selected work">
      <a href={menus[0][2][1]}>Selected work</a>
      {work.map(({ name, href, result, description, category, tags }) => (
        <article key={href}>
          <p>
            <strong>{result}</strong>
            <span>{category}</span>
          </p>
          <h2>
            <a
              href={href}
              target={href === partner ? "_blank" : undefined}
              rel="noreferrer"
            >
              {name}
            </a>
          </h2>
          <p>{description}</p>
          <ul>
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

const promises = [
  "Every enquiry is tracked.",
  "Reports show cost per lead.",
  "We judge the work by enquiries.",
];
const plan = [
  [
    "01 / AUDIT",
    "We pull your search visibility, your ad accounts and the places your enquiries leak. You keep the findings whether you hire us or not.",
  ],
  [
    "02 / BUILD",
    "Tracking, landing pages and campaigns live by week four. You approve every rand before it spends.",
  ],
  [
    "03 / COMPOUND",
    "Search and AI visibility build behind the site and keep adding up. Ads can bring leads in sooner while they do.",
  ],
];
function Paper({ method = false }: { method?: boolean }) {
  const title = method ? "The first 90 days" : "Position zero";
  return (
    <section className="paper" id={method ? "plan" : "position"}>
      <h2 aria-label={title}>
        <svg viewBox={method ? "0 0 1180 98" : "0 0 980 99"} aria-hidden="true">
          <text x="0" y="78">
            {title.toUpperCase()}
          </text>
        </svg>
      </h2>
      {method ? (
        <ol>
          {plan.map(([step, copy]) => (
            <li key={step}>
              <b>{step}</b>
              {copy}
            </li>
          ))}
        </ol>
      ) : (
        <ol reversed>
          {promises.map((line, i) => (
            <li key={line}>
              <b>0{3 - i}</b>
              <span>{line}</span>
            </li>
          ))}
        </ol>
      )}
      <p>
        {method
          ? "Written down before you sign. No twelve-month lock-in."
          : "Position zero is the answer above the answers. That’s where we put service businesses."}
      </p>
    </section>
  );
}

function Expertise() {
  return (
    <>
      <section id="expertise" aria-label="Services">
        {services.map(({ label, name, copy, note }) => (
          <article key={name}>
            <span>{label}</span>
            <h2>{name}</h2>
            <p>{copy}</p>
            <small>{note}</small>
          </article>
        ))}
      </section>
      <section id="partner">
        <div>
          <strong>Where our AI search work comes from</strong>
          <h2>
            <a
              href={partner}
              aria-label="Visit cognexa.co.za"
              target="_blank"
              rel="noreferrer"
            >
              Cognexa
            </a>
          </h2>
          <p>
            We build AI systems for a living. That’s our second company,{" "}
            <a href={partner} target="_blank" rel="noreferrer">
              cognexa.co.za
            </a>
            . It’s why optimising for AI search (ChatGPT, Perplexity, Google AI
            Overviews) ships with every engagement here instead of appearing as
            a line item.
          </p>
        </div>
        <small>
          Automation
          <br />
          AI search optimisation
          <br />
          Custom AI builds
        </small>
      </section>
    </>
  );
}

export function Story() {
  return (
    <div id="story">
      <div id="stage">
        <div id="gl-canvas" aria-hidden="true" />
        <Opening />
        <Portfolio />
        <Paper />
        <Calculator />
        <Paper method />
        <Expertise />
      </div>
      <div id="distances" aria-hidden="true">
        {Object.entries(durations).map(([name, duration]) => (
          <div
            key={name}
            data-chapter={name}
            style={{ height: Math.round(duration * 100) + "svh" }}
          />
        ))}
      </div>
    </div>
  );
}
