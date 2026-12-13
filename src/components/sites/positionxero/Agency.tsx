import Image from "next/image";
import { Fragment } from "react";
import { Price } from "./Calculator";
import { menus, sections, work } from "./content";

const site = "https://www.positionxero.com";
const metrics = [
  ["100%", "Open-book reporting on every rand"],
  ["24h", "To reply to every enquiry"],
  ["0", "Long-term contracts required"],
  ["7 days", "To a live package site, once we have your details"],
];
function Founders() {
  return (
    <section id="founders">
      <small>Who You’re Working With</small>
      <h2>Founder-led, with open-book reporting</h2>
      <dl>
        {metrics.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <ul>
        {["Month-to-month", "No lock-in contracts", "Founder-led"].map(
          (text) => (
            <li key={text}>{text}</li>
          ),
        )}
      </ul>
      <div className="profile">
        <figure>
          <Image
            unoptimized
            src="/sites/positionxero/images/founders.jpg"
            width={768}
            height={1376}
            alt="Ronnie James Botes and Keegan Shane Haumann"
          />
          <figcaption>
            Ronnie James Botes &amp; Keegan Shane Haumann, Co-Founders
          </figcaption>
        </figure>
        <div>
          <p>
            Position Xero is founder-led: Ronnie James Botes and Keegan Shane
            Haumann started it and still run it. Before this, we worked inside
            an international company whose whole business was what we do now:
            lead generation, web development and SEO. Keegan came from
            full-stack development, Ronnie from web builds and SEO. We set this
            agency up so you see everything: every rand, every lead, every
            report. Day to day you work with the person who runs your service,
            and a founder stays close to the account.
          </p>
          <p>
            Our AI edge comes from our second company,{" "}
            <a href={work[0].href} target="_blank" rel="noreferrer">
              Cognexa
            </a>
            , where we build AI solutions for businesses. That’s why optimising
            for AI search (ChatGPT, Perplexity, Google AI Overviews) comes as
            standard here instead of as an add-on.
          </p>
          <aside>
            <p>
              <b>Don’t take our word for it. Audit us.</b> Run positionxero.com
              through any SEO auditor (try{" "}
              <a
                href="https://www.seoptimer.com/"
                target="_blank"
                rel="noreferrer"
              >
                SEOptimer
              </a>
              ) right now. You’ll find the on-page work in top shape and a weak
              backlink grade. The domain is young, and link authority is the one
              thing in SEO you can’t buy or rush: it compounds with age, content
              and real citations. We publish that anyway, because an agency that
              hides its weak spots would be the real red flag. Watch it climb.
            </p>
          </aside>
          <p>
            Every step is written down before you sign:{" "}
            <a href={site + "/how-we-work"}>here’s your first 90 days</a>.
          </p>
          <div className="actions">
            <a href={site + "/about"}>Our Full Story →</a>
            <a href={site + "/contact"}>Work With Us →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

type Detail = (typeof sections)[number]["cards"][number];
function DetailCard({ title, photo, body, tag, href, number, more }: Detail) {
  const contents = (
    <>
      {photo && (
        <Image
          unoptimized
          {...photo}
          alt={photo.alt}
          width={1200}
          height={630}
        />
      )}
      {number && <b>{number}</b>}
      {photo && <small>{tag}</small>}
      <h3>{title}</h3>
      {body && (
        <p>
          {body
            .split(/R(\d+)/g)
            .map((part, i) =>
              i % 2 ? (
                <Price key={i} rand={Number(part)} />
              ) : (
                <Fragment key={i}>{part}</Fragment>
              ),
            )}
        </p>
      )}
      {!photo && tag && <small>{tag}</small>}
      {more && <span>{more}</span>}
    </>
  );
  return (
    <li>
      {href ? <a href={href}>{contents}</a> : <article>{contents}</article>}
    </li>
  );
}

export function Agency() {
  return (
    <div id="agency">
      <Founders />
      {sections.map(({ id, title, label, intro, cards, ordered, cta }) => {
        const Group = ordered ? "ol" : "ul";
        return (
          <section key={label} id={id}>
            <small>{label}</small>
            <h2>{title}</h2>
            {intro && <p>{intro}</p>}
            <Group className="details" data-count={cards.length}>
              {cards.map((card) => (
                <DetailCard key={card.title} {...card} />
              ))}
            </Group>
            {cta.length > 0 && (
              <div className="actions">
                {cta.map(({ href, label }) => (
                  <a
                    key={href}
                    target={
                      href.startsWith("https://wa.me") ? "_blank" : undefined
                    }
                    rel="noreferrer"
                    href={href}
                  >
                    {label}
                  </a>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

const columns = [
  [
    ["Home", "/"],
    ["Packages", "/packages"],
    ["Blog", "/blog/"],
    ["Work", "/work"],
    ["SEO Packages", "/seo"],
  ],
  [
    ["About", "/about"],
    ["Cognexa", "/cognexa"],
    ["Contact", "/contact"],
    ["How We Work", "/how-we-work"],
    ["FAQ", "/faq"],
  ],
  [
    ["Web Design South Africa", "/web-design-south-africa"],
    ["Web Design Pretoria", "/web-design-pretoria"],
    ["SEO South Africa", "/seo-south-africa"],
    ["Web Design Johannesburg", "/web-design-johannesburg"],
  ],
];
function Phone() {
  return <a href="tel:+27662412155">+27 66 241 2155</a>;
}

export function Closing() {
  const packages = site + "/packages";
  return (
    <>
      <section id="outro">
        <canvas aria-hidden="true" />
        <div>
          <h2>Your free website, built in code.</h2>
          <p>
            We build it free, then from <Price rand={499} /> a month to host it
            and look after it. No contract. Bigger projects are priced on your
            brief.
          </p>
          <a className="pill" href={packages}>
            See the packages
          </a>
          <p>
            Or call <Phone />
          </p>
          <p>
            Just need a website? <a href={packages}>See our packages</a>
          </p>
          <small>Centurion, Gauteng · We reply within 24 hours</small>
        </div>
      </section>
      <footer>
        <nav aria-label="Footer">
          {columns.map((links, index) => (
            <div key={links[0][0]}>
              {index === 2 && <strong>Markets</strong>}
              {links.map(([text, path]) => (
                <a key={path} href={site + path}>
                  {text}
                </a>
              ))}
              {index === 2 && <Phone />}
            </div>
          ))}
          <div>
            <strong>Links ▾</strong>
            <a href={site + "/blog/"}>Blog</a>
            <a href={site + "/web-design-prices-south-africa"}>
              Web Design Prices
            </a>
            <div>
              {[
                ...menus[2].slice(1),
                ["Sortlist", "https://www.sortlist.com/agency/position-xero"],
              ].map(([name, href]) => (
                <a key={name} href={href} target="_blank" rel="noreferrer">
                  {name}
                </a>
              ))}
            </div>
          </div>
          <div>
            <a href={site + "/contact"}>Contact</a>
            <a href={site + "/contact"}>Contact us</a>
            <a href={site + "/privacy"}>Privacy Policy</a>
            <a href={site + "/terms"}>Terms</a>
          </div>
        </nav>
        <small>
          © <time dateTime="2026">2026</time> Position Xero · Centurion,
          Gauteng, South Africa
        </small>
      </footer>
    </>
  );
}
