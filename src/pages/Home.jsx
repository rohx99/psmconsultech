import { usePageTitle } from "../components/usePageTitle.js";
import { Link } from "react-router-dom";
import { Arrow, Button, Container, Eyebrow, Icon } from "../components/ui.jsx";
import { apps, company } from "../site.js";

const PRINCIPLES = [
  { icon: "lock", title: "Privacy by design", text: "Personal details are shared only with the people a user chooses. Identity documents are stored privately and never shown to other users." },
  { icon: "users", title: "Community first", text: "We build with samaj organisations and institutions, so every platform reflects the values and trust of the people it serves." },
  { icon: "shield", title: "Safe by default", text: "OTP-verified accounts, member-only contact, blocking and reporting, and human review keep our platforms respectful." },
  { icon: "spark", title: "Made in India", text: "Designed for Indian families: simple on any phone, fast on slow networks and clear in the languages people use." },
];

const STEPS = [
  { no: "01", title: "Listen", text: "We start with the community or institution: how they work today, and what trust looks like for them." },
  { no: "02", title: "Build", text: "Secure web and mobile apps, admin panels for organisers, and payments that follow Indian regulations." },
  { no: "03", title: "Support", text: "Ongoing support, updates and a named grievance contact, so families always know whom to reach." },
];

const TRUST = [
  { to: "/privacy-policy", label: "Privacy Policy", icon: "lock" },
  { to: "/terms", label: "Terms & Conditions", icon: "doc" },
  { to: "/refund-policy", label: "Refund & Cancellation", icon: "clock" },
  { to: "/child-safety", label: "Child Safety Standards", icon: "shield" },
  { to: "/delete-account", label: "Delete your account", icon: "trash" },
  { to: "/contact", label: "Grievance & Support", icon: "mail" },
];

export default function Home() {
  usePageTitle("", "PSM Consultech builds trusted digital platforms for Indian communities, including Sagpan, a community-first matrimony app.");
  const featured = apps[0];

  return (
    <>
      {/* hero */}
      <section className="grain relative overflow-hidden bg-ink-900 text-ivory">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-saffron-500/15 blur-[130px]" aria-hidden="true" />
        <div className="absolute -right-24 bottom-[-10rem] h-[26rem] w-[26rem] rounded-full bg-teal-400/10 blur-[120px]" aria-hidden="true" />
        <Container className="relative grid items-center gap-16 pb-24 pt-36 lg:grid-cols-12 lg:pb-32 lg:pt-44">
          <div className="lg:col-span-7">
            <div className="animate-rise">
              <Eyebrow dark>Digital platforms for Indian communities</Eyebrow>
            </div>
            <h1 className="mt-7 animate-rise font-display text-[2.9rem] font-light leading-[1.02] tracking-tight [animation-delay:80ms] sm:text-7xl lg:text-[5.2rem]">
              Technology that brings <em className="font-normal italic text-saffron-300">communities</em> closer.
            </h1>
            <p className="mt-8 max-w-xl animate-rise text-lg leading-8 text-ivory/65 [animation-delay:160ms]">
              {company.brand} designs and runs trusted apps for families, samaj organisations and institutions, beginning with
              <strong className="font-semibold text-ivory"> Sagpan</strong>, a community-first matrimony platform.
            </p>
            <div className="mt-10 flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
              <Button to="/apps">Explore our apps <Arrow /></Button>
              <Button to="/about" variant="ghost">About the company</Button>
            </div>
          </div>

          {/* composition */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5" aria-hidden="true">
            <div className="absolute inset-8 rounded-[2.5rem] bg-gradient-to-br from-saffron-400/30 via-transparent to-teal-400/20 blur-2xl" />
            <div className="relative animate-float rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron-300">{featured.category}</p>
                  <p className="mt-1 font-display text-3xl">{featured.name}</p>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">Live</span>
              </div>
              <div className="mt-6 space-y-3">
                {["Verified with mobile OTP", "Visible only to chosen communities", "Contact shared after both accept"].map((t) => (
                  <div key={t} className="flex items-center gap-3 rounded-2xl border border-white/5 bg-ink-950/40 px-4 py-3.5 text-sm text-ivory/80">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-saffron-400/15 text-saffron-300"><Icon name="check" className="h-4 w-4" /></span>
                    {t}
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                {[["Samaj", "panels"], ["Secure", "chat"], ["Event", "registrations"]].map(([a, b]) => (
                  <div key={a} className="rounded-2xl bg-white/[0.04] px-2 py-4">
                    <p className="font-display text-lg text-ivory">{a}</p>
                    <p className="text-[11px] uppercase tracking-wider text-ivory/45">{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* apps */}
      <section className="py-24 lg:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Our apps</Eyebrow>
              <h2 className="mt-5 font-display text-4xl font-light tracking-tight sm:text-5xl">One company, platforms people can trust.</h2>
            </div>
            <Link to="/apps" className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-900">
              View all apps <Arrow />
            </Link>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-5">
            {apps.map((app, i) => (
              <Link
                key={app.slug}
                to={`/apps/${app.slug}`}
                className={`group relative overflow-hidden rounded-[2rem] border border-ink-900/10 bg-white p-8 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(11_16_32/0.35)] sm:p-10 ${
                  apps.length === 1 ? "lg:col-span-5" : i === 0 ? "lg:col-span-3" : "lg:col-span-2"
                }`}
              >
                <div className={`absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br ${app.accent} blur-2xl transition duration-700 group-hover:scale-125`} aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-900/45">{app.category}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${app.status === "live" ? "bg-emerald-500/10 text-emerald-700" : "bg-ink-900/5 text-ink-900/55"}`}>
                      {app.status === "live" ? "Live" : "Coming soon"}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-4xl tracking-tight">{app.name}</h3>
                  <p className="mt-4 max-w-md leading-7 text-ink-900/65">{app.summary}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                    Learn more <Arrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* principles */}
      <section className="border-y border-ink-900/5 bg-sand/50 py-24 lg:py-32">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>What we stand for</Eyebrow>
              <h2 className="mt-5 font-display text-4xl font-light tracking-tight sm:text-5xl">Trust is the product.</h2>
              <p className="mt-6 leading-7 text-ink-900/65">
                Our apps handle some of the most personal decisions a family makes. Every feature starts with one question: would we trust it
                with our own family?
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-[2rem] border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:col-span-8">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="bg-ivory p-8 sm:p-10">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink-900 text-saffron-300"><Icon name={p.icon} /></span>
                  <h3 className="mt-6 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-ink-900/65">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* how we work */}
      <section className="py-24 lg:py-32">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-light tracking-tight sm:text-5xl">Built alongside the people who use it.</h2>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.no} className="border-t border-ink-900/15 pt-8">
                <p className="font-display text-5xl font-light text-saffron-500">{s.no}</p>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 leading-7 text-ink-900/65">{s.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* trust centre */}
      <section className="pb-24 lg:pb-32">
        <Container>
          <div className="grain relative overflow-hidden rounded-[2.5rem] bg-ink-900 px-6 py-14 text-ivory sm:px-14 sm:py-20">
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-saffron-500/20 blur-[100px]" aria-hidden="true" />
            <div className="relative grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <Eyebrow dark>Trust centre</Eyebrow>
                <h2 className="mt-5 font-display text-4xl font-light tracking-tight sm:text-5xl">Clear policies. Real people to reach.</h2>
                <p className="mt-6 leading-7 text-ivory/60">
                  Everything you need to know about how we handle data, payments, safety and account deletion across all our apps.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                {TRUST.map((t) => (
                  <Link key={t.to} to={t.to} className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition hover:border-saffron-300/40 hover:bg-white/[0.07]">
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <span className="text-saffron-300"><Icon name={t.icon} /></span>
                      {t.label}
                    </span>
                    <Arrow className="text-ivory/40 group-hover:text-saffron-300" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
