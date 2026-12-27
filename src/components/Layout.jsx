import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Button, Container, Logo } from "./ui.jsx";
import { company, fullAddress, liveApps } from "../site.js";

const NAV = [
  { to: "/about", label: "About" },
  { to: "/apps", label: "Our Apps" },
  { to: "/contact", label: "Contact" },
];

const LEGAL = [
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms & Conditions" },
  { to: "/refund-policy", label: "Refund & Cancellation" },
  { to: "/shipping-policy", label: "Shipping & Delivery" },
  { to: "/child-safety", label: "Child Safety Standards" },
  { to: "/delete-account", label: "Delete Account" },
];

function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const overDark = !scrolled && !open; // every page starts with a dark hero

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        overDark ? "bg-transparent" : "border-b border-ink-900/5 bg-ivory/85 shadow-[0_1px_30px_-12px_rgb(11_16_32/0.25)] backdrop-blur-xl"
      }`}
    >
      <Container className="flex h-20 items-center justify-between">
        <Logo light={overDark} />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  overDark
                    ? isActive ? "text-saffron-300" : "text-ivory/75 hover:text-ivory"
                    : isActive ? "text-ink-900" : "text-ink-900/60 hover:text-ink-900"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
          <Button to="/contact" variant={overDark ? "ghost" : "dark"} className="ml-3 !px-5 !py-2.5">
            Get in touch
          </Button>
        </nav>
        <button
          type="button"
          className={`grid h-11 w-11 place-items-center rounded-full md:hidden ${overDark ? "text-ivory" : "text-ink-900"}`}
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </Container>
      {open && (
        <nav className="border-t border-ink-900/5 bg-ivory px-5 pb-6 pt-2 md:hidden" aria-label="Mobile">
          {[...NAV, { to: "/delete-account", label: "Delete Account" }].map((n) => (
            <Link key={n.to} to={n.to} className="block border-b border-ink-900/5 py-4 text-lg font-medium text-ink-900">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-ink-950 text-ivory/70">
      <div className="absolute bottom-[-40%] left-[-10%] h-96 w-96 rounded-full bg-saffron-500/10 blur-[120px]" aria-hidden="true" />
      <Container className="relative pb-10 pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-7 text-ivory/55">
              {company.brand} builds trusted digital platforms for Indian families, communities and institutions.
            </p>
            <a href={`mailto:${company.email}`} className="mt-6 inline-block font-display text-xl text-ivory hover:text-saffron-300">
              {company.email}
            </a>
          </div>
          <FooterCol title="Company" links={[{ to: "/", label: "Home" }, ...NAV]} />
          <FooterCol title="Apps" links={[{ to: "/apps", label: "All apps" }, ...liveApps.map((a) => ({ to: `/apps/${a.slug}`, label: a.name }))]} />
          <FooterCol title="Legal" links={LEGAL} wide />
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs leading-6 text-ivory/40 md:flex-row md:items-end md:justify-between">
          <div>
            <p>© {new Date().getFullYear()} {company.legalEntity}. All rights reserved.</p>
            <p>Principal place of business: {fullAddress()}</p>
          </div>
          <p>GSTIN: {company.gstin} · Udyam: {company.udyam}</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links, wide = false }) {
  return (
    <div className={wide ? "lg:col-span-3" : "lg:col-span-2"}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ivory/40">{title}</p>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.to + l.label}>
            <Link to={l.to} className="transition hover:text-saffron-300">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
