import { usePageTitle } from "../components/usePageTitle.js";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button, Container, Eyebrow, Icon, PageHero } from "../components/ui.jsx";
import { company, liveApps } from "../site.js";

const field =
  "mt-2 w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3 text-[15px] text-ink-900 placeholder:text-ink-900/35 transition focus:border-saffron-500 focus:outline-none focus:ring-4 focus:ring-saffron-400/20";

// Linked from Google Play's Data safety form and from each app. Users can request deletion here without reinstalling the app.
export default function DeleteAccount() {
  usePageTitle("Delete your account", `How to delete your account and data in apps by ${company.brand}.`);
  const [params] = useSearchParams();
  const initial = liveApps.find((a) => a.slug === params.get("app"))?.name || liveApps[0]?.name || "";
  const [form, setForm] = useState({ app: initial, name: "", mobile: "", email: "", reason: "" });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const body = `Please delete my ${form.app} account and its data.\n\nName: ${form.name}\nRegistered mobile: ${form.mobile}\nEmail for confirmation: ${form.email}\nReason (optional): ${form.reason}`;
    window.location.href = `mailto:${company.privacyEmail}?subject=${encodeURIComponent(`Account deletion request — ${form.app}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Account deletion"
        title="Delete your account and data."
        intro={`You can delete your account in any app by ${company.brand} at any time, from inside the app or with the form below. You don't need to reinstall the app.`}
      />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Option 1 · In the app</Eyebrow>
            <h2 className="mt-5 font-display text-3xl">Fastest way</h2>
            <ol className="mt-8 space-y-4">
              {["Open the app and log in with your mobile number.", "Go to My Profile → Settings.", "Tap Delete account.", "Confirm with the one-time password (OTP) sent to your mobile."].map((s, i) => (
                <li key={s} className="flex gap-4 rounded-2xl border border-ink-900/10 bg-white p-5 text-[15px] text-ink-900/75">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink-900 font-display text-sm text-saffron-300">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-ink-900/10 bg-white p-6">
                <span className="text-rose-600"><Icon name="trash" /></span>
                <h3 className="mt-4 font-semibold">What we delete</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-900/65">
                  <li>• Your profile, photos and personal details</li>
                  <li>• Uploaded identity documents</li>
                  <li>• Requests, shortlists and chat messages</li>
                  <li>• Your mobile number from our login records</li>
                </ul>
              </div>
              <div className="rounded-[1.5rem] border border-ink-900/10 bg-white p-6">
                <span className="text-saffron-600"><Icon name="clock" /></span>
                <h3 className="mt-4 font-semibold">What we keep, and for how long</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-900/65">
                  <li>• Payment and invoice records, for as long as tax and accounting laws require (usually up to 8 years)</li>
                  <li>• Records needed for a legal claim, fraud prevention or a law enforcement request</li>
                  <li>• Messages you sent remain visible to the other person until they delete that chat</li>
                </ul>
              </div>
            </div>
            <p className="mt-6 text-sm leading-6 text-ink-900/55">
              Deletion is completed within 30 days of a verified request. Backups are overwritten within a further 30 days. Deleted accounts
              can't be restored.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={submit} className="rounded-[2rem] border border-ink-900/10 bg-white p-7 sm:p-10 lg:sticky lg:top-28">
              <Eyebrow>Option 2 · Request online</Eyebrow>
              <h2 className="mt-5 font-display text-3xl">Deletion request</h2>
              <p className="mt-2 text-sm leading-6 text-ink-900/55">
                Use this if you can't open the app. We'll verify the request with an OTP on your registered mobile before deleting anything.
              </p>
              <div className="mt-8 grid gap-5">
                <label className="text-sm font-semibold">App
                  <select className={field} value={form.app} onChange={set("app")}>
                    {liveApps.map((a) => <option key={a.slug}>{a.name}</option>)}
                  </select>
                </label>
                <label className="text-sm font-semibold">Full name<input required className={field} value={form.name} onChange={set("name")} /></label>
                <label className="text-sm font-semibold">Registered mobile number
                  <input required type="tel" inputMode="numeric" pattern="[0-9+ \-]{10,15}" className={field} value={form.mobile} onChange={set("mobile")} placeholder="10-digit mobile" />
                </label>
                <label className="text-sm font-semibold">Email for confirmation<input required type="email" className={field} value={form.email} onChange={set("email")} /></label>
                <label className="text-sm font-semibold">Reason (optional)<textarea rows={3} className={field} value={form.reason} onChange={set("reason")} /></label>
              </div>
              <Button className="mt-8 w-full" variant="dark">Send deletion request</Button>
              {sent ? (
                <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                  Your email app should now be open. Send the email to finish your request. If nothing opened, email{" "}
                  <a className="font-semibold underline" href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a> from any email address.
                </p>
              ) : (
                <p className="mt-4 text-xs leading-5 text-ink-900/45">
                  This opens your email app with the request filled in. You can also email {company.privacyEmail} directly.
                </p>
              )}
            </form>
          </div>
        </Container>
      </section>
    </>
  );
}
