import { usePageTitle } from "../components/usePageTitle.js";
import { useState } from "react";
import { Button, Container, Eyebrow, Icon, PageHero } from "../components/ui.jsx";
import { apps, company, fullAddress } from "../site.js";

const field =
  "mt-2 w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3 text-[15px] text-ink-900 placeholder:text-ink-900/35 transition focus:border-saffron-500 focus:outline-none focus:ring-4 focus:ring-saffron-400/20";

export default function Contact() {
  usePageTitle("Contact us", `Contact ${company.brand}: support, grievances and business enquiries.`);
  const [form, setForm] = useState({ name: "", email: "", phone: "", topic: "Support", app: apps[0].name, message: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // No server needed: the form opens the visitor's email app with everything filled in.
  const submit = (e) => {
    e.preventDefault();
    const to = form.topic === "Grievance" ? company.grievanceOfficer.email : company.supportEmail;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nApp: ${form.app}\nTopic: ${form.topic}\n\n${form.message}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(`${form.topic} — ${form.app}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <PageHero eyebrow="Contact" title="We're here to help." intro="Questions about an app, your account, a payment or a complaint: reach us and a real person will reply." />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            {[
              { icon: "mail", title: "Support", lines: [<a key="s" href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>, company.hours] },
              { icon: "phone", title: "Phone", lines: [company.phone] },
              { icon: "pin", title: "Principal place of business", lines: [company.legalEntity, fullAddress()] },
              { icon: "mail", title: "Business enquiries", lines: [<a key="b" href={`mailto:${company.email}`}>{company.email}</a>] },
            ].map((c) => (
              <div key={c.title} className="flex gap-5 rounded-[1.5rem] border border-ink-900/10 bg-white p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink-900 text-saffron-300"><Icon name={c.icon} /></span>
                <div className="text-[15px] leading-7 text-ink-900/70 [&_a]:font-semibold [&_a]:text-ink-900 [&_a:hover]:text-saffron-600">
                  <p className="font-semibold text-ink-900">{c.title}</p>
                  {c.lines.map((l, i) => <p key={i}>{l}</p>)}
                </div>
              </div>
            ))}

            <div id="grievance" className="scroll-mt-28 rounded-[1.5rem] bg-ink-900 p-7 text-ivory">
              <Eyebrow dark>Grievance Officer</Eyebrow>
              <p className="mt-4 text-[15px] leading-7 text-ivory/70">
                In line with the Information Technology Act, 2000 and the rules under it, and the Digital Personal Data Protection Act, 2023,
                complaints can be sent to our Grievance Officer:
              </p>
              <p className="mt-4 font-semibold">{company.grievanceOfficer.name}</p>
              <a href={`mailto:${company.grievanceOfficer.email}`} className="text-saffron-300 hover:underline">{company.grievanceOfficer.email}</a>
              <p className="mt-3 text-sm text-ivory/55">{fullAddress()}</p>
              <p className="mt-4 text-sm text-ivory/55">We acknowledge complaints within 24 hours and resolve them within 15 days.</p>
            </div>
          </div>

          <form onSubmit={submit} className="rounded-[2rem] border border-ink-900/10 bg-white p-7 sm:p-10 lg:col-span-7">
            <h2 className="font-display text-3xl">Send us a message</h2>
            <p className="mt-2 text-sm text-ink-900/55">This opens your email app with the message ready to send.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold">Full name<input required className={field} value={form.name} onChange={set("name")} placeholder="Your name" /></label>
              <label className="text-sm font-semibold">Email<input required type="email" className={field} value={form.email} onChange={set("email")} placeholder="you@example.com" /></label>
              <label className="text-sm font-semibold">Mobile (optional)<input type="tel" className={field} value={form.phone} onChange={set("phone")} placeholder="10-digit mobile" /></label>
              <label className="text-sm font-semibold">App
                <select className={field} value={form.app} onChange={set("app")}>
                  {apps.map((a) => <option key={a.slug}>{a.name}</option>)}
                  <option>General / company</option>
                </select>
              </label>
              <label className="text-sm font-semibold sm:col-span-2">Topic
                <select className={field} value={form.topic} onChange={set("topic")}>
                  {["Support", "Payment or refund", "Report a user or content", "Privacy request", "Grievance", "Business enquiry"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label className="text-sm font-semibold sm:col-span-2">Message
                <textarea required rows={6} className={field} value={form.message} onChange={set("message")} placeholder="How can we help?" />
              </label>
            </div>
            <Button className="mt-8 w-full sm:w-auto" variant="dark">Send message</Button>
          </form>
        </Container>
      </section>
    </>
  );
}
