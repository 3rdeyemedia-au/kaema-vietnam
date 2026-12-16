import { useEffect, useState } from "react";
import { initSite } from "./site.js";
import { LITE } from "./base.js";
import { Header, Footer, MailForm, Phone } from "./parts.jsx";
import { ABOUT, VISION, MISSION, CONNECT, IMPORT, EXPORT, SOURCING, EMAIL, SITE, STRIP, STEPS, CONNECTS, VALUES, MARKET, MARKET_NOTE } from "./content.js";

const PIECES = ["p", "o1", "n", "t", "o2", "s"];
const portrait = innerWidth / innerHeight < 1.4;
const COLS = portrait ? 5 : 11, ROWS = portrait ? 9 : 6;

function Box() {
  return (
    <svg className="box" viewBox="0 0 44 26" aria-hidden="true">
      <path d="M2 2h40v22H2zM9 7v12M15 7v12M21 7v12M27 7v12M33 7v12" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

function Story() {
  return (
    <section id="story" aria-label="Pontos">
      <span id="top" />
      <div className="stage">
        <div className="cam film-cam" aria-hidden="true">
          {LITE ? <canvas id="film-frames" width="1280" height="720" /> : <video id="film" muted playsInline preload="none" tabIndex={-1} />}
          <img className="film-hero" src={LITE ? "/img/hero-m.webp" : "/img/hero.webp"} alt="" fetchPriority="high" />
          <img className="film-port" src="/img/port.webp" alt="" />
        </div>
        <div className="stage__shade" aria-hidden="true" />

        <div className="wipe" aria-hidden="true" style={{ "--cols": COLS, "--rows": ROWS }}>
          {Array.from({ length: COLS * ROWS }, (_, i) => <i key={i} />)}
        </div>

        <div className="cam logo-cam" role="img" aria-label="Pontos">
          <div className="hang">
            <svg className="cable" viewBox="0 0 60 1200" aria-hidden="true">
              <path d="M30 0V1128" stroke="#98a1ba" strokeWidth="2.4" />
              <path d="M21 1122h18v22H21z" fill="#ff6b35" />
              <path d="M30 1144v12c10 2 14 9 14 16 0 10-7 16-15 16-7 0-12-4-13-11" fill="none" stroke="#ff6b35" strokeWidth="5.5" strokeLinecap="round" />
            </svg>
            {PIECES.map((p) => <img key={p} data-piece={p} src={`/img/logo/${p}.png`} alt="" />)}
          </div>
        </div>

        <div className="loader" role="status" aria-label="Loading">
          <p className="loader__count"><span className="loader__n">0</span><small>%</small></p>
          <div className="loader__bar"><i /></div>
        </div>

        <div className="hero-copy">
          <h1><span>Quality products.</span> <span>Reliable supply.</span> <span>Global partnerships.</span></h1>
          <div className="hero-copy__side">
            <p>{ABOUT.intro}</p>
            <a className="btn btn--orange" href="#contact">Let's connect</a>
          </div>
        </div>
        <p className="cue" aria-hidden="true">Scroll to lower the load</p>

        <div className="band">
          <div className="band__track">
            <div className="panel panel--lead">
              <h2>Connecting Vietnam with the world.</h2>
              <p>{ABOUT.focus}</p>
            </div>
            <div className="panel panel--cards">
              <h2>What we do</h2>
              <div className="cards">
                <article className="card card--light"><h3>Import</h3><p>{IMPORT}</p></article>
                <article className="card card--line"><h3>Export</h3><p>{EXPORT}</p></article>
                <article className="card card--orange"><h3>Global sourcing</h3><p>{SOURCING}</p></article>
              </div>
            </div>
            <div className="panel panel--name">
              <p className="greek" lang="el">Πόντος</p>
              <div>
                <h2>Named after the sea.</h2>
                <p>Pontos is the ancient Greek word for the sea, the route that has connected traders and markets for thousands of years.</p>
              </div>
            </div>
            <div className="panel panel--ask">
              <h2>Trading with Vietnam?</h2>
              <a className="btn btn--orange" href="#contact">Talk to our team</a>
            </div>
          </div>
          <div className="strip" aria-hidden="true">
            <div className="strip__row">
              {[0, 1, 2].flatMap((n) => STRIP.map((s, i) => (
                <span key={`${n}${s}`} className={i % 2 ? "is-outline" : ""}>{s}<Box /></span>
              )))}
            </div>
          </div>
        </div>

        <p className="word word--l">Sourced worldwide.</p>
        <p className="word word--r">Supplied in Vietnam.</p>

        <div className="port-copy">
          <h2>Making the complex simple.</h2>
          <p>International trade comes with challenges. Our focus is on making it more accessible, efficient and reliable for our business partners.</p>
          <a className="btn btn--orange" href="#services">See how we do it</a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="services__head">
        <h2 id="services-title" data-reveal>Five parts of every trade. One team to coordinate them.</h2>
        <p data-reveal="0.1">We simplify international trade by coordinating everything between the manufacturer and the distributor. Open a container to see what is inside.</p>
      </div>
      <ol className="stack">
        {STEPS.map((s, i) => (
          <li key={s.name} className={`load load--${s.tone}${open === i ? " is-open" : ""}`} data-drop>
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`load-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                <span className="load__name">{s.name}</span>
                <span className="load__line">{s.line}</span>
                <span className="load__bars" aria-hidden="true"><i /><i /></span>
              </button>
            </h3>
            <div className="load__body" id={`load-${i}`} inert={open !== i}>
              <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
      <a className="link link--after" href="/what-we-do/">See everything we do</a>
    </section>
  );
}

function Shelf() {
  return (
    <section id="mission" className="shelf" aria-labelledby="mission-title">
      <div className="shelf__bg" aria-hidden="true">
        <img className="shelf__dark" src="/img/aisle.webp" alt="" loading="lazy" />
        <img className="shelf__lit" src="/img/aisle.webp" alt="" loading="lazy" />
      </div>
      <div className="shelf__open">
        <h2 id="mission-title">From source to shelf.</h2>
        <p>Our mission is {MISSION[0].toLowerCase() + MISSION.slice(1)}</p>
        <a className="btn btn--white" href="/about/">Read about Pontos</a>
      </div>
      <ul className="names">
        {CONNECTS.map((p) => (
          <li key={p.name} data-reveal><span>{p.name}</span><small>{p.line}</small></li>
        ))}
      </ul>
    </section>
  );
}

function Market() {
  return (
    <section id="market" className="market" aria-labelledby="market-title">
      <div className="market__view">
        <img className="market__bg" src="/img/port-above.webp" alt="" loading="lazy" />
        <div className="market__copy">
          <h2 id="market-title">Vietnam in numbers.</h2>
          <dl>
            {MARKET.map((m) => (
              <div key={m.label}><dt>{m.label}</dt><dd>{m.pre}<span data-count={m.n}>{m.n}</span>{m.post}</dd></div>
            ))}
          </dl>
          <p className="footnote">{MARKET_NOTE}</p>
        </div>
        <img className="plane plane--shadow" src="/img/plane.webp" alt="" aria-hidden="true" loading="lazy" />
        <img className="plane" src="/img/plane.webp" alt="" aria-hidden="true" loading="lazy" />
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="values" aria-labelledby="values-title">
      <figure data-reveal><img src="/img/origin.webp" alt="Timber export crates beside misty tea hills at sunrise" loading="lazy" /></figure>
      <div className="values__text">
        <h2 id="values-title" data-reveal>What we stand by.</h2>
        <dl>
          {VALUES.map((v) => (
            <div key={v.title} data-reveal><dt>{v.title}</dt><dd>{v.body}</dd></div>
          ))}
        </dl>
        <a className="link link--after" href="/about/">More about Pontos</a>
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section className="audience" aria-label="Our vision">
      <div className="audience__brands">
        <p className="audience__label" data-reveal>Our vision</p>
        <h2 data-reveal>{VISION}</h2>
        <p data-reveal="0.08">{ABOUT.network}</p>
        <a className="btn btn--white" href="#contact" data-reveal="0.14">Start a partnership</a>
      </div>
      <div className="audience__shops">
        <h3 data-reveal>Looking for a product?</h3>
        <p data-reveal="0.08">Tell us what you need, how much and where. We will look for the right manufacturer, in Vietnam or overseas.</p>
        <a className="link" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Sourcing request")}`} data-reveal="0.14">Send a sourcing request</a>
      </div>
    </section>
  );
}

const ENQUIRY_FIELDS = [["name", "Name"], ["company", "Company"], ["country", "Country"], ["role", "Business type"], ["email", "Email"]];

function Enquiry() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__copy">
        <h2 id="contact-title" data-reveal>Let's connect.</h2>
        <p data-reveal="0.08">{CONNECT}</p>
        <ul data-reveal="0.14">
          <li><span>Email</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          <li><span>Phone, Zalo, WhatsApp</span><Phone /></li>
          <li><span>Website</span><a href="/">{SITE}</a></li>
        </ul>
      </div>
      <MailForm fields={ENQUIRY_FIELDS} subject={(f) => `Website enquiry: ${f.get("company") || f.get("name")}`}>
          <div className="form__row">
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Company<input name="company" required autoComplete="organization" /></label>
          </div>
          <div className="form__row">
            <label>Country<input name="country" required autoComplete="country-name" placeholder="Where you are based" /></label>
            <label>I am a
              <select name="role" defaultValue="Distributor">
                <option>Distributor</option><option>Manufacturer</option><option>Supplier</option><option>Retailer</option><option>Something else</option>
              </select>
            </label>
          </div>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>How can we help?<textarea name="message" rows="4" placeholder="The products you make or need, your markets, and your timing." /></label>
          <button className="btn btn--orange" type="submit">Send enquiry</button>
      </MailForm>
    </section>
  );
}

export default function App() {
  useEffect(() => initSite(), []);
  return (
    <>
      <Header page="home" />
      <main>
        <Story />
        <Services />
        <Shelf />
        <Market />
        <Values />
        <Audience />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
