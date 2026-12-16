// The inner pages. Each folder's index.html says which one to show (data-page on the body).
import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { REDUCED, startScroll, reveals } from "./base.js";
import { Header, Footer, MailForm, Phone } from "./parts.jsx";
import { ABOUT, VISION, MISSION, VALUES, CONNECT, COMPANY, EMAIL } from "./content.js";
import { NAME_STORY, WORK, LEGAL_DATE, PRIVACY, TERMS } from "./pages-content.js";
import "./style.css";
import "./pages.css";

const Container = ({ orange, ...props }) => <img src={`/img/container${orange ? "-orange" : ""}.webp`} width="1100" height="376" alt="" {...props} />;

/* ---------- about ---------- */
function About() {
  return (
    <>
      <section className="a-hero">
        <img className="a-hero__img" src="/img/about.webp" alt="" fetchPriority="high" data-drift />
        <div className="a-hero__copy">
          <h1>Connecting Vietnam with the world.</h1>
          <p>{ABOUT.intro}</p>
        </div>
      </section>

      <section className="a-intro">
        <p className="a-intro__big" data-reveal>Quality products. Reliable supply. Global partnerships.</p>
        <div className="a-intro__text">
          <p data-reveal>{ABOUT.focus}</p>
          <p data-reveal>{ABOUT.network}</p>
        </div>
      </section>

      <section className="sea" aria-labelledby="sea-title">
        <p className="greek" lang="el" data-reveal>Πόντος</p>
        <div className="sea__text">
          <h2 id="sea-title" data-reveal>Our name means the sea.</h2>
          <div>{NAME_STORY.map((t) => <p key={t} data-reveal>{t}</p>)}</div>
        </div>
      </section>

      <section className="aims" aria-label="Our vision and mission">
        <div className="aims__vision">
          <h2 data-reveal>Our vision</h2>
          <p className="aims__lead" data-reveal>{VISION}</p>
        </div>
        <div className="aims__mission">
          <h2 data-reveal>Our mission</h2>
          <p className="aims__text" data-reveal>{MISSION}</p>
        </div>
      </section>

      <section className="a-values" aria-labelledby="a-values-title">
        <h2 id="a-values-title">What we stand by.</h2>
        <dl>
          {VALUES.map((v) => <div key={v.title} data-reveal><dt>{v.title}</dt><dd>{v.body}</dd></div>)}
        </dl>
      </section>

      <Next title="See how we make trade simple." href="/what-we-do/" label="View what we do" />
    </>
  );
}

/* ---------- what we do ---------- */
function What() {
  return (
    <>
      <section className="m-hero">
        <h1>What we do</h1>
        <p>We bring quality international products into Vietnam, take Vietnamese products to the world, and coordinate everything in between.</p>
        <div className="m-hero__img"><img src="/img/yard.webp" alt="A crane lowers a blue shipping container onto a white truck at a port in the morning sun" fetchPriority="high" data-drift /></div>
      </section>

      <div className="stages">
        <div className="stages__yard" aria-hidden="true">
          <div className="pile">
            {WORK.map((g, i) => (
              <div key={g.id} className="pile__box"><Container orange={i === 2} /><span>{g.name}</span></div>
            ))}
          </div>
        </div>
        <div className="stages__list">
          {WORK.map((g) => (
            <section key={g.id} className="stagegroup" aria-labelledby={g.id}>
              <h2 id={g.id}>{g.name}</h2>
              <p className="stagegroup__line">{g.line}</p>
              <dl>
                {g.items.map((it) => <div key={it.title} data-reveal><dt>{it.title}</dt><dd>{it.body}</dd></div>)}
              </dl>
            </section>
          ))}
        </div>
      </div>

      <Next title="Have a product to move?" href="/contact-us/" label="Let's connect" />
    </>
  );
}

/* ---------- contact ---------- */
const TOPICS = { import: "Bringing products into Vietnam", export: "Buying products made in Vietnam", sourcing: "Finding a product or supplier", other: "Something else" };
const CONTACT_FIELDS = [["name", "Name"], ["company", "Company"], ["email", "Email"], ["phone", "Phone"], ["prefer", "Prefers"]];

function Contact() {
  const about = new URLSearchParams(location.search).get("about");
  return (
    <>
      <section className="c-main">
        <div className="c-main__copy">
          <h1>Let's connect.</h1>
          <p>{CONNECT}</p>
          <a className="c-big" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="c-phone">Phone / Zalo / WhatsApp</p>
          <Phone className="c-big" />
        </div>
        <MailForm fields={CONTACT_FIELDS} subject={(f) => `${f.get("topic")}: ${f.get("company") || f.get("name")}`}>
          <label>What is it about?
            <select name="topic" defaultValue={TOPICS[about] || TOPICS.import}>{Object.values(TOPICS).map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <div className="form__row">
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Company (optional)<input name="company" autoComplete="organization" /></label>
          </div>
          <div className="form__row">
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
          </div>
          <fieldset>
            <legend>How should we reply?</legend>
            <label><input type="radio" name="prefer" value="Email" defaultChecked />Email</label>
            <label><input type="radio" name="prefer" value="Phone" />Phone</label>
            <label><input type="radio" name="prefer" value="Zalo" />Zalo</label>
            <label><input type="radio" name="prefer" value="WhatsApp" />WhatsApp</label>
          </fieldset>
          <label>Message<textarea name="message" rows="5" required /></label>
          <p className="form__note">This opens your email app with the message filled in. See our <a href="/privacy-policy/">privacy policy</a>.</p>
          <button className="btn btn--orange" type="submit">Send message</button>
        </MailForm>
      </section>
      <div className="c-arrive"><img src="/img/arrival.webp" alt="A cargo plane comes in to land over a harbour and container port at dusk" loading="lazy" data-drift /></div>
    </>
  );
}

/* ---------- privacy and terms ---------- */
const slug = (t) => t.toLowerCase().replace(/[^a-z]+/g, "-");

function Legal({ doc, contact }) {
  const parts = [...doc.parts, ["Contact us", null]];
  return (
    <article className="legal">
      <header>
        <h1>{doc.title}</h1>
        <p>{doc.intro}</p>
        <p className="legal__date">Last updated {LEGAL_DATE}</p>
      </header>
      <nav aria-label="On this page"><ul>{parts.map(([t]) => <li key={t}><a href={`#${slug(t)}`}>{t}</a></li>)}</ul></nav>
      <div className="legal__text">
        {parts.map(([t, body]) => (
          <section key={t} id={slug(t)}>
            <h2>{t}</h2>
            {body
              ? body.map((b, i) => (Array.isArray(b) ? <ul key={i}>{b.map((x) => <li key={x}>{x}</li>)}</ul> : <p key={i}>{b}</p>))
              : <p>{contact}<br />{COMPANY}<br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><Phone /></p>}
          </section>
        ))}
      </div>
    </article>
  );
}

function Next({ title, href, label }) {
  return (
    <section className="next">
      <h2 data-reveal>{title}</h2>
      <a className="btn btn--white" href={href} data-reveal="0.08">{label}</a>
    </section>
  );
}

function NotFound() {
  return <section className="legal"><header><h1>This page has sailed.</h1><p>We could not find what you were looking for.</p><a className="btn btn--orange" href="/">Go to the home page</a></header></section>;
}

const VIEWS = {
  about: About, what: What, contact: Contact, missing: NotFound,
  privacy: () => <Legal doc={PRIVACY} contact="For privacy questions, contact:" />,
  terms: () => <Legal doc={TERMS} contact="For questions about these terms, contact:" />,
};

function initPage() {
  const { lenis, stop } = startScroll();
  const onScroll = () => document.body.classList.toggle("past-story", scrollY > 30); // solid header once the page moves
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const goTo = (hash, opts) => {
    const el = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) lenis.scrollTo(el, { offset: -140, ...opts });
    return el;
  };
  const onLink = (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    const el = a && goTo(a.getAttribute("href"), { duration: 1.1 });
    if (!el) return;
    e.preventDefault();
    history.replaceState(null, "", a.getAttribute("href"));
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
  };
  document.addEventListener("click", onLink);

  const ctx = gsap.context(() => {
    reveals();
    const boxes = [...document.querySelectorAll(".pile__box")];
    document.querySelectorAll(".stagegroup").forEach((g, i) => {
      // stage i lands on the pile when its section arrives, and lifts off again on the way back up
      const moves = i > 0 && !REDUCED;
      if (moves) gsap.set(boxes[i], { y: -260, autoAlpha: 0 });
      ScrollTrigger.create({
        trigger: g, start: "top 62%", end: "bottom 62%",
        onToggle: ({ isActive }) => boxes[i].classList.toggle("is-on", isActive),
        onEnter: () => moves && gsap.to(boxes[i], { y: 0, autoAlpha: 1, duration: 0.8, ease: "bounce.out", overwrite: true }),
        onLeaveBack: () => moves && gsap.to(boxes[i], { y: -260, autoAlpha: 0, duration: 0.45, ease: "power2.in", overwrite: true }),
      });
    });
    if (!REDUCED) gsap.utils.toArray("[data-drift]").forEach((el) => gsap.fromTo(el, { yPercent: -5 }, {
      yPercent: 5, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    }));
  });
  const refresh = () => ScrollTrigger.refresh();
  addEventListener("load", refresh);
  document.fonts?.ready.then(() => { refresh(); goTo(location.hash, { immediate: true }); });
  return () => {
    removeEventListener("scroll", onScroll);
    removeEventListener("load", refresh);
    document.removeEventListener("click", onLink);
    ctx.revert();
    stop();
  };
}

function Page() {
  const id = document.body.dataset.page, View = VIEWS[id];
  useEffect(() => initPage(), []);
  return (
    <>
      <Header page={id} />
      <main id="top"><View /></main>
      <Footer />
      <div className="enter" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => <i key={i} style={{ "--d": `${(i % 8) * 45 + (((i % 8) * 7 + Math.floor(i / 8) * 5) % 4) * 50}ms` }} />)}
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Page />);
