import { usePageTitle } from "../components/usePageTitle.js";
import { Button, Arrow, Container, Eyebrow, Icon, PageHero } from "../components/ui.jsx";
import { company, fullAddress } from "../site.js";

const VALUES = [
  { icon: "heart", title: "Respect for families", text: "Decisions about marriage belong to families. Our tools support them and never pressure them." },
  { icon: "lock", title: "Data minimisation", text: "We collect only what a feature needs, explain why, and let people delete their account at any time." },
  { icon: "users", title: "Partnership with communities", text: "Samaj organisations and institutions help shape our platforms and manage their own members." },
  { icon: "shield", title: "Accountability", text: "A named grievance officer, published policies and quick responses to every complaint." },
];

export default function About() {
  usePageTitle("About us", `${company.brand} builds trusted digital platforms for Indian communities.`);
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>A technology company for <em className="italic text-saffron-300">India's communities</em>.</>}
        intro={`${company.brand} builds and operates digital platforms that help families, samaj organisations and institutions connect with confidence.`}
      />

      <section className="py-24 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Our story</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-light tracking-tight">Started with one question.</h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-ink-900/70 lg:col-span-7">
            <p>
              Communities across India have always helped families find the right match and organise samuh lagan ceremonies. Most of
              that work still happens on paper registers, phone calls and scattered messaging groups.
            </p>
            <p>
              We asked how technology could make this easier without losing the trust and personal touch that make communities work. The
              answer was to build platforms <em>with</em> community organisations rather than around them.
            </p>
            <p>
              Our first platform, <strong className="text-ink-900">Sagpan</strong>, brings matrimony, samuh lagan registrations and community
              events together in one secure app.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-ink-900/5 bg-sand/50 py-24 lg:py-28">
        <Container>
          <Eyebrow>Our values</Eyebrow>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-[1.75rem] border border-ink-900/10 bg-ivory p-8">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink-900 text-saffron-300"><Icon name={v.icon} /></span>
                <h3 className="mt-6 text-lg font-semibold">{v.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-ink-900/65">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 lg:py-28">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Company details</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-light tracking-tight">Registered in India.</h2>
            <p className="mt-6 leading-7 text-ink-900/65">All our apps are published and operated by PSM Consultech, a sole proprietorship registered under GST and Udyam (MSME).</p>
            <Button to="/contact" variant="dark" className="mt-8">Contact us <Arrow /></Button>
          </div>
          <dl className="divide-y divide-ink-900/10 rounded-[1.75rem] border border-ink-900/10 bg-white lg:col-span-7">
            {[
              ["Trade name", company.brand],
              ["Proprietor", company.legalName],
              ["Constitution", company.constitution],
              ["GSTIN", company.gstin],
              ["Udyam (MSME)", company.udyam],
              ["Principal place of business", fullAddress()],
              ["Email", company.email],
              ["Phone", company.phone],
            ].map(([k, val]) => (
              <div key={k} className="grid gap-1 px-7 py-5 sm:grid-cols-3">
                <dt className="text-sm font-semibold text-ink-900/50">{k}</dt>
                <dd className="text-[15px] text-ink-900 sm:col-span-2">{val}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
