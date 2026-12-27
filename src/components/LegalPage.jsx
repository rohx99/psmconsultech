import { usePageTitle } from "./usePageTitle.js";
import { useEffect, useState } from "react";
import { Container, PageHero } from "./ui.jsx";
import { company } from "../site.js";

// sections: [{ id, title, body: <jsx> }]
export default function LegalPage({ eyebrow = "Legal", title, intro, sections, metaDescription }) {
  usePageTitle(title, metaDescription || intro);
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, [sections]);

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro}>
        <p className="mt-8 text-sm text-ivory/45">Last updated: {company.policiesUpdated}</p>
      </PageHero>
      <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav className="sticky top-28" aria-label="On this page">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-900/40">On this page</p>
            <ol className="mt-5 space-y-1 border-l border-ink-900/10">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm transition ${
                      active === s.id ? "border-saffron-500 font-semibold text-ink-900" : "border-transparent text-ink-900/50 hover:text-ink-900"
                    }`}
                  >
                    <span className="mr-2 tabular-nums text-ink-900/30">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <article className="prose-legal max-w-3xl lg:col-span-9">
          {sections.map((s) => (
            <section key={s.id}>
              <h2 id={s.id}>{s.title}</h2>
              {s.body}
            </section>
          ))}
          <div className="mt-16 rounded-2xl border border-ink-900/10 bg-white/60 p-6 text-sm leading-6">
            <strong>Questions about this policy?</strong> Write to{" "}
            <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a> or our Grievance Officer at{" "}
            <a href={`mailto:${company.grievanceOfficer.email}`}>{company.grievanceOfficer.email}</a>.
          </div>
        </article>
      </Container>
    </>
  );
}
