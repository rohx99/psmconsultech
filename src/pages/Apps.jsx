import { usePageTitle } from "../components/usePageTitle.js";
import { Link } from "react-router-dom";
import { Arrow, Container, Icon, PageHero } from "../components/ui.jsx";
import { apps, company } from "../site.js";

export default function Apps() {
  usePageTitle("Our apps", `Apps published by ${company.brand}.`);
  return (
    <>
      <PageHero
        eyebrow="Our apps"
        title="Platforms we build and run."
        intro={`Every app below is published by ${company.brand} on the web, Google Play and the App Store, under the same policies and support.`}
      />
      <section className="py-20 lg:py-28">
        <Container className="space-y-8">
          {apps.map((app) => (
            <article key={app.slug} className="group relative grid overflow-hidden rounded-[2rem] border border-ink-900/10 bg-white lg:grid-cols-12">
              <div className={`relative flex min-h-56 items-end bg-ink-900 p-10 lg:col-span-5`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${app.accent} opacity-80`} aria-hidden="true" />
                <div className="grid-lines absolute inset-0" aria-hidden="true" />
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ivory/60">{app.category}</p>
                  <p className="mt-2 font-display text-5xl text-ivory">{app.name}</p>
                </div>
              </div>
              <div className="p-8 sm:p-10 lg:col-span-7">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${app.status === "live" ? "bg-emerald-500/10 text-emerald-700" : "bg-ink-900/5 text-ink-900/55"}`}>
                  {app.status === "live" ? "Live" : "Coming soon"}
                </span>
                <p className="mt-5 text-lg leading-8 text-ink-900/70">{app.summary}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {app.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] text-ink-900/75">
                      <span className="mt-0.5 text-saffron-600"><Icon name="check" className="h-5 w-5" /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to={`/apps/${app.slug}`} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                  {app.status === "live" ? "App details, support & policies" : "Learn more"} <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
