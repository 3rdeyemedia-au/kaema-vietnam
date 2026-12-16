import { useEffect, useRef, useState } from "react";
import { COMPANY, EMAIL, PHONE, PHONE_HREF, SITE, PAGES } from "./content.js";

export function Logo({ className = "" }) {
  return <img className={`logo ${className}`} src="/img/logo.png" alt="Pontos" width="2194" height="426" />;
}

// plain text until a real number is set in content.js
export const Phone = ({ className }) => (PHONE_HREF ? <a className={className} href={PHONE_HREF}>{PHONE}</a> : <span className={className}>{PHONE}</span>);

export function Header({ page }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    document.querySelectorAll("main, .footer").forEach((el) => { el.inert = open; });
    dispatchEvent(new CustomEvent("pontos-menu", { detail: open }));
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const wide = matchMedia("(min-width: 1001px)");
    const onWide = () => wide.matches && setOpen(false);
    addEventListener("keydown", onKey);
    addEventListener("pageshow", onShow);
    wide.addEventListener("change", onWide);
    function onShow(e) { if (e.persisted) setOpen(false); } // back button
    return () => { removeEventListener("keydown", onKey); removeEventListener("pageshow", onShow); wide.removeEventListener("change", onWide); };
  }, [open]);
  return (
    <header className="site-header">
      <a href={page === "home" ? "#top" : "/"} className="site-header__brand" aria-label={page === "home" ? "Pontos, back to top" : "Pontos, home"}><Logo /></a>
      <button ref={toggle} type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}<span aria-hidden="true"><i /><i /></span>
      </button>
      <nav id="menu" aria-label="Main">
        {PAGES.map((p) => (
          <a key={p.id} href={p.id === page && page === "home" ? "#top" : p.href} className={p.id === "contact" ? "btn btn--white btn--sm" : undefined}
            aria-current={p.id === page ? "page" : undefined} onClick={() => setOpen(false)}>{p.name}</a>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <Logo className="footer__logo" />
      <div className="footer__row">
        <nav aria-label="Footer">
          {PAGES.map((p) => <a key={p.id} href={p.href}>{p.name}</a>)}
        </nav>
        <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href="/">{SITE}</a></p>
        <p>Phone / Zalo / WhatsApp<br /><Phone /></p>
        <p><a href="/privacy-policy/">Privacy policy</a><a href="/terms-and-conditions/">Terms and conditions</a></p>
      </div>
      <p className="footer__end">© {new Date().getFullYear()} {COMPANY}. All rights reserved.</p>
    </footer>
  );
}

// Opens the visitor's own email app with the form filled in. `fields` is [input name, label in the email].
export function MailForm({ fields, subject, children }) {
  const [sent, setSent] = useState(false);
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [...fields.map(([n, label]) => `${label}: ${f.get(n) || "-"}`), "", f.get("message")].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject(f))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  // the form stays mounted so "Edit my details" keeps what was typed
  return (
    <div className="form-wrap">
      <form className="form" onSubmit={submit} hidden={sent}>{children}</form>
      {sent && (
        <div className="form form--sent" role="status">
          <h3>Your email is ready to send.</h3>
          <p>Your mail app should have opened with your details filled in. Press send there and it reaches our team.</p>
          <p>Nothing opened? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          <button className="btn btn--line" type="button" onClick={() => setSent(false)}>Edit my details</button>
        </div>
      )}
    </div>
  );
}
