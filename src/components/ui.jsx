import { Link } from "react-router-dom";
import { company } from "../site.js";

export const Container = ({ className = "", children }) => (
  <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>
);

export const Eyebrow = ({ children, dark = false }) => (
  <p
    className={`inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.22em] ${
      dark ? "text-saffron-300" : "text-saffron-600"
    }`}
  >
    <span className={`h-px w-6 ${dark ? "bg-saffron-300/70" : "bg-saffron-500"}`} />
    {children}
  </p>
);

const BUTTON = {
  primary: "bg-saffron-400 text-ink-950 hover:bg-saffron-300 shadow-[0_8px_30px_-8px_rgb(238_176_79/0.6)]",
  dark: "bg-ink-900 text-ivory hover:bg-ink-800",
  ghost: "border border-white/15 text-ivory hover:border-white/35 hover:bg-white/5",
  outline: "border border-ink-900/15 text-ink-900 hover:border-ink-900/40 hover:bg-ink-900/[0.03]",
};

export function Button({ to, href, variant = "primary", className = "", children, ...rest }) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 ${BUTTON[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button className={cls} {...rest}>{children}</button>;
}

export const Arrow = ({ className = "" }) => (
  <svg viewBox="0 0 20 20" fill="none" className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 ${className}`} aria-hidden="true">
    <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Logo = ({ light = false }) => (
  // The logo artwork has a white background, so it sits on a white badge: this keeps it readable on dark sections too.
  <Link
    to="/"
    className={`group inline-flex shrink-0 items-center rounded-xl bg-white px-2.5 py-1.5 transition duration-300 hover:-translate-y-px ${
      light ? "shadow-[0_8px_30px_-12px_rgb(0_0_0/0.6)] ring-1 ring-white/20" : "shadow-sm ring-1 ring-ink-900/10"
    }`}
    aria-label={`${company.brand} home`}
  >
    <img src="/company_logo_web.png" alt={company.brand} width="473" height="160" className="h-9 w-auto sm:h-10" decoding="async" />
  </Link>
);

// simple line icons
const PATHS = {
  shield: "M12 3 4.5 6v5.5c0 4.6 3.2 8.6 7.5 9.5 4.3-.9 7.5-4.9 7.5-9.5V6L12 3Zm-3 9 2 2 4-4",
  users: "M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM21 19v-1a4 4 0 0 0-3-3.87M15.5 3.13a3.5 3.5 0 0 1 0 6.75",
  heart: "M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9.5h-13V11Zm6.5 4v2",
  spark: "M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8",
  phone: "M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z",
  mail: "M3.5 6.5h17v11h-17v-11Zm0 0L12 13l8.5-6.5",
  pin: "M12 21s6.5-5.8 6.5-11.2a6.5 6.5 0 1 0-13 0C5.5 15.2 12 21 12 21Zm0-8.7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  doc: "M7 3.5h7l4 4v13H7v-17Zm7 0v4h4M10 12h5m-5 3.5h5",
  layers: "m12 3.5 8.5 4.5-8.5 4.5L3.5 8 12 3.5Zm-8.5 8.5 8.5 4.5 8.5-4.5m-17 4 8.5 4.5 8.5-4.5",
  check: "m5 12.5 4.5 4.5L19 7.5",
  trash: "M4.5 7h15M10 11v6m4-6v6M6.5 7l1 13h9l1-13M9 7V4.5h6V7",
  clock: "M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
};
export const Icon = ({ name, className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d={PATHS[name]} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// dark page header used by inner pages
export function PageHero({ eyebrow, title, intro, children }) {
  return (
    <section className="grain relative overflow-hidden bg-ink-900 text-ivory">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-saffron-500/20 blur-[110px]" aria-hidden="true" />
      <Container className="relative pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="max-w-3xl animate-rise">
          {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
          <h1 className="mt-5 font-display text-4xl font-light leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-8 text-ivory/65">{intro}</p>}
          {children}
        </div>
      </Container>
    </section>
  );
}
