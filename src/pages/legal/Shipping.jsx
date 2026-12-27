import LegalPage from "../../components/LegalPage.jsx";
import { company } from "../../site.js";

const sections = [
  {
    id: "digital",
    title: "Digital services only",
    body: (
      <p>
        <strong>{company.brand}</strong> sells digital services only: membership plans and features inside our apps and websites. We do
        not sell or ship physical goods, so there are no shipping charges and nothing is delivered to a postal address.
      </p>
    ),
  },
  {
    id: "delivery",
    title: "How and when you receive the service",
    body: (
      <ul>
        <li>After a successful payment, the plan is activated on your account, usually within minutes, and always within <strong>24 hours</strong> of the payment being confirmed.</li>
        <li>You can see the active plan, its start and end dates in the app under My Plan.</li>
        <li>An invoice or payment confirmation is available in the app and is sent to you on request.</li>
      </ul>
    ),
  },
  {
    id: "not-received",
    title: "If you didn't receive your plan",
    body: (
      <p>
        If your plan isn't active within 24 hours of payment, email <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a> with
        your registered mobile number and payment reference. We will activate it or refund you in full, as described in our{" "}
        <a href="/refund-policy">Refund & Cancellation Policy</a>.
      </p>
    ),
  },
];

export default function Shipping() {
  return <LegalPage title="Shipping & Delivery Policy" intro="Our services are digital, delivered to your account after payment." sections={sections} />;
}
