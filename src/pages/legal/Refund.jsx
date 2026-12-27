import LegalPage from "../../components/LegalPage.jsx";
import { company } from "../../site.js";

const sections = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <p>
        This policy applies to paid membership plans and other digital services bought from <strong>{company.brand}</strong> on our
        websites and apps. Our plans are digital services that start soon after payment, so the rules below explain when you can cancel and when
        you get your money back.
      </p>
    ),
  },
  {
    id: "cancellation",
    title: "Cancelling an order",
    body: (
      <ul>
        <li><strong>Before the plan starts:</strong> if a payment is still awaiting confirmation, you can cancel the order in the app (My Plan → Cancel). Any amount already charged is refunded in full.</li>
        <li><strong>After the plan starts:</strong> a plan can't be cancelled midway. It stays active until its end date.</li>
        <li>Plans do not renew automatically, so nothing more is charged unless you buy again.</li>
      </ul>
    ),
  },
  {
    id: "refunds",
    title: "When we refund",
    body: (
      <>
        <p>We give a full refund when:</p>
        <ul>
          <li>You were charged but the plan was not activated, and we can't activate it.</li>
          <li>You were charged twice for the same order, or charged the wrong amount.</li>
          <li>You cancel an order before the plan starts.</li>
          <li>A technical fault on our side made the paid features unusable for most of the plan, and we couldn't fix it.</li>
        </ul>
        <p>
          We don't refund an active plan because you found a match, stopped using the app, changed your mind, or because your account was
          suspended for breaking our <a href="/terms">Terms</a>.
        </p>
      </>
    ),
  },
  {
    id: "how",
    title: "How to request a refund",
    body: (
      <ol>
        <li>Email <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a> within <strong>7 days</strong> of the payment.</li>
        <li>Include your registered mobile number, the payment date, the amount and the transaction or UPI reference.</li>
        <li>We reply within 2 working days and decide within 7 working days.</li>
      </ol>
    ),
  },
  {
    id: "timeline",
    title: "Refund timelines",
    body: (
      <>
        <p>Approved refunds go back to the original payment method:</p>
        <table>
          <thead><tr><th>Payment method</th><th>Usually credited within</th></tr></thead>
          <tbody>
            <tr><td>UPI</td><td>3–5 working days</td></tr>
            <tr><td>Debit or credit card</td><td>5–7 working days</td></tr>
            <tr><td>Net banking or wallet</td><td>5–7 working days</td></tr>
          </tbody>
        </table>
        <p>Timing after we release the refund depends on your bank.</p>
      </>
    ),
  },
  {
    id: "app-stores",
    title: "Purchases through Google Play or the App Store",
    body: (
      <p>
        If you bought a plan through Google Play or Apple's App Store, the purchase is made with that store. Refunds follow the store's own policy
        and are requested from the store, for example through Google Play's order history or Apple's "Report a Problem" page.
      </p>
    ),
  },
  {
    id: "donations",
    title: "Event fees and donations",
    body: (
      <p>
        Samuh lagan registration fees and donations made on community event pages are paid directly to the organising samaj, not to us. For
        refunds of those payments, contact the samaj listed on the event page. We are happy to help you reach them.
      </p>
    ),
  },
];

export default function Refund() {
  return <LegalPage title="Refund & Cancellation Policy" intro="When you can cancel an order, when we refund, and how long it takes." sections={sections} />;
}
