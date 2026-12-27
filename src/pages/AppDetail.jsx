import { usePageTitle } from "../components/usePageTitle.js";
import { Link, useParams } from "react-router-dom";
import { Arrow, Button, Container, Eyebrow, Icon, PageHero } from "../components/ui.jsx";
import { apps, company } from "../site.js";
import NotFound from "./NotFound.jsx";

// Each app's page doubles as its "Support URL" (App Store) and website (Google Play).
export default function AppDetail() {
  const { slug } = useParams();
  const app = apps.find((a) => a.slug === slug);
  usePageTitle(app ? `${app.name} — ${app.category}` : "App not found", app?.summary);
  if (!app) return <NotFound />;
  const live = app.status === "live";

  const links = [
    { to: "/privacy-policy", label: "Privacy Policy", icon: "lock" },
    { to: "/terms", label: "Terms & Conditions", icon: "doc" },
    { to: "/refund-policy", label: "Refund & Cancellation", icon: "clock" },
    { to: "/child-safety", label: "Child Safety Standards", icon: "shield" },
    { to: `/delete-account?app=${app.slug}`, label: "Delete your account", icon: "trash" },
  ];

  return (
    <>
      <PageHero eyebrow={`${app.category} · by ${company.brand}`} title={app.name} intro={app.summary}>
        <div className="mt-10 flex flex-wrap gap-3">
          {live && app.url && (
            <Button href={app.url} target="_blank" rel="noreferrer">Open {app.name} <Arrow /></Button>
          )}
          <Button href={`mailto:${company.supportEmail}?subject=${encodeURIComponent(`${app.name} support`)}`} variant="ghost">
            Contact support
          </Button>
        </div>
        {live && <p className="mt-6 text-sm text-ivory/45">Android and iPhone apps: coming soon on Google Play and the App Store.</p>}
      </PageHero>

      <section className="py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Features</Eyebrow>
            <ul className="mt-8 divide-y divide-ink-900/10 border-y border-ink-900/10">
              {app.features.map((f) => (
                <li key={f} className="flex items-start gap-4 py-5 text-lg text-ink-900/80">
                  <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-saffron-400/15 text-saffron-600"><Icon name="check" className="h-4 w-4" /></span>
                  {f}
                </li>
              ))}
            </ul>
            {live && (
              <div className="mt-12 rounded-[1.75rem] border border-ink-900/10 bg-white p-8">
                <h2 className="font-display text-2xl">Safety on {app.name}</h2>
                <ul className="mt-5 space-y-3 text-[15px] leading-7 text-ink-900/70">
                  <li>• Accounts are verified with a one-time password sent to the user's mobile number.</li>
                  <li>• Only users aged 18 and above can register.</li>
                  <li>• Contact details are shared only after both people accept a request.</li>
                  <li>• Users can report or block any profile. Our team reviews reports and removes accounts that break the rules.</li>
                  <li>• Identity documents are stored privately and are never shown to other users.</li>
                </ul>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-[1.75rem] bg-ink-900 p-8 text-ivory">
              <h2 className="font-display text-2xl">Support</h2>
              <p className="mt-3 text-sm leading-6 text-ivory/60">We reply within 2 working days. {company.hours}.</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex gap-3"><span className="text-saffron-300"><Icon name="mail" /></span><a className="hover:text-saffron-300" href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a></div>
                <div className="flex gap-3"><span className="text-saffron-300"><Icon name="phone" /></span><span>{company.phone}</span></div>
              </dl>
            </div>
            <div className="rounded-[1.75rem] border border-ink-900/10 bg-white p-3">
              <p className="px-5 pb-2 pt-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-900/45">Policies for {app.name}</p>
              {links.map((l) => (
                <Link key={l.to} to={l.to} className="group flex items-center justify-between rounded-2xl px-5 py-3.5 text-sm font-medium transition hover:bg-sand/60">
                  <span className="flex items-center gap-3"><span className="text-saffron-600"><Icon name={l.icon} /></span>{l.label}</span>
                  <Arrow className="text-ink-900/30 group-hover:text-ink-900" />
                </Link>
              ))}
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
