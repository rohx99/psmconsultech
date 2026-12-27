import { Link } from "react-router-dom";
import LegalPage from "../../components/LegalPage.jsx";
import { company, fullAddress, liveApps } from "../../site.js";

const appNames = liveApps.map((a) => a.name).join(", ");

const sections = [
  {
    id: "scope",
    title: "Who we are and what this covers",
    body: (
      <>
        <p>
          This Privacy Policy explains how <strong>{company.legalEntity}</strong> ("we", "us") collects, uses, shares and protects personal data
          when you use our websites and apps, including <strong>{appNames}</strong> (together, the "Services").
        </p>
        <p>
          We are the data fiduciary for the personal data processed through the Services, under the Digital Personal Data Protection Act, 2023
          ("DPDP Act") and the Information Technology Act, 2000 and its rules. Principal place of business: {fullAddress()}.
        </p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "Data we collect",
    body: (
      <>
        <h3>Data you give us</h3>
        <ul>
          <li><strong>Account:</strong> mobile number, name, gender and date of birth.</li>
          <li><strong>Profile (matrimony):</strong> religion, community, sub-community and city; marital status, height, mother tongue, birth time and place, rashi and similar details; education, work and income range; family details; address; and an "about me" text.</li>
          <li><strong>Photos</strong> you upload to your profile, and images you send in chat.</li>
          <li><strong>Identity documents</strong> you choose to upload for verification (for example Aadhaar, PAN or passport).</li>
          <li><strong>Visibility choices:</strong> the communities and cities you allow to see your profile.</li>
          <li><strong>Messages</strong> you send to other members, and your requests, acceptances and shortlists.</li>
          <li><strong>Payments:</strong> the plan you buy, amount, date and transaction reference. Card, UPI and bank details are handled by our payment partners and are not stored by us.</li>
          <li><strong>Event forms:</strong> samuh lagan registration details and photos, and donation details (donor name, mobile, UPI reference or payment screenshot).</li>
          <li><strong>Support:</strong> what you tell us when you contact us or report a user.</li>
        </ul>
        <h3>Data collected automatically</h3>
        <ul>
          <li>Device and log data such as IP address, device type, operating system, app version and the time of requests, used for security and to fix problems.</li>
          <li>Online status and "last seen" time inside chat, shown only to your accepted members.</li>
        </ul>
        <p>We do not use advertising trackers and we do not sell personal data.</p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your data",
    body: (
      <ul>
        <li>To create and secure your account, including sending one-time passwords (OTP) by SMS.</li>
        <li>To show your profile to members of the communities you have chosen, and to suggest matches.</li>
        <li>To let members send requests, chat and share contact details after both accept.</li>
        <li>To verify profiles and keep the platform safe: preventing fraud, fake profiles, harassment and misuse.</li>
        <li>To process payments, activate plans and keep invoices.</li>
        <li>To run community features such as samuh lagan registrations, event donations and samaj panels.</li>
        <li>To respond to support requests, complaints and legal requests.</li>
        <li>To send important service messages. We send promotional messages only with your consent, and you can opt out at any time.</li>
      </ul>
    ),
  },
  {
    id: "legal-basis",
    title: "Why we are allowed to use it",
    body: (
      <p>
        We process personal data on the basis of your <strong>consent</strong>, given when you register and use the Services, and for{" "}
        <strong>legitimate uses</strong> allowed by the DPDP Act, such as meeting legal obligations, responding to emergencies and preventing
        fraud. You can withdraw consent at any time by deleting your account (see <a href="#your-rights">Your rights</a>). Withdrawal does not
        affect processing that happened before it.
      </p>
    ),
  },
  {
    id: "who-sees",
    title: "Who can see your information",
    body: (
      <>
        <table>
          <thead><tr><th>Who</th><th>What they can see</th></tr></thead>
          <tbody>
            <tr><td>Members of the communities you allow</td><td>Your profile: name, age, photos, community, education, work, family details, city and state. Not your mobile number, email, exact address or documents.</td></tr>
            <tr><td>Accepted members (both of you accepted)</td><td>Additionally your mobile number, email and address, plus your messages to them, your online status and last seen time.</td></tr>
            <tr><td>Your samaj organisation</td><td>Samaj organisations that partner with us can see the profiles of users in their community, including uploaded documents, to verify members and handle complaints. They can block users who break the rules.</td></tr>
            <tr><td>Event organisers</td><td>Samaj organisers see the registration and donation forms submitted for their own events.</td></tr>
            <tr><td>Our team</td><td>Authorised staff, on a need-to-know basis, for support, verification and safety.</td></tr>
          </tbody>
        </table>
        <p>Profiles of deactivated or blocked accounts are hidden from everyone.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Service providers and other sharing",
    body: (
      <>
        <p>We share data only with providers who help us run the Services, under contracts that require them to protect it:</p>
        <ul>
          <li><strong>SMS delivery</strong> (for example MSG91): your mobile number and the OTP.</li>
          <li><strong>Payments</strong> (for example Razorpay, UPI apps and banks): what is needed to process a payment.</li>
          <li><strong>Cloud hosting and database</strong> providers that store and serve the Services.</li>
        </ul>
        <p>
          We may also disclose data when required by law, a court order or a government authority, or to protect the rights, safety and
          property of our users and the company. If our business is merged or sold, data may pass to the new owner under this policy.
        </p>
        <p>
          Some providers may store data on servers outside India. Where that happens, we transfer data only as permitted under the DPDP Act and
          with protection equivalent to this policy.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep data",
    body: (
      <ul>
        <li>Account and profile data: while your account is active. When you delete your account, we delete it within 30 days.</li>
        <li>Chat messages: until both people in a chat delete it, or both accounts are deleted.</li>
        <li>Payment and invoice records: for as long as tax and accounting laws require (usually up to 8 years).</li>
        <li>Security logs: up to 180 days, or longer if needed for an investigation or legal claim.</li>
        <li>OTP codes: a few minutes. Only a scrambled (hashed) form is stored.</li>
      </ul>
    ),
  },
  {
    id: "security",
    title: "How we protect data",
    body: (
      <ul>
        <li>All traffic is encrypted in transit (HTTPS).</li>
        <li>Identity documents and payment screenshots are stored privately and can be opened only by you and authorised reviewers.</li>
        <li>Login uses one-time passwords. Passwords for organiser panels are stored only as secure hashes.</li>
        <li>Access is limited, logged and rate-limited to stop abuse.</li>
      </ul>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the DPDP Act you can:</p>
        <ul>
          <li><strong>Access</strong> a summary of your personal data and how it is used.</li>
          <li><strong>Correct or update</strong> your data, most of which you can edit yourself in the app.</li>
          <li><strong>Erase</strong> your data by deleting your account: in the app, or on our <Link to="/delete-account">account deletion page</Link>.</li>
          <li><strong>Withdraw consent</strong> at any time.</li>
          <li><strong>Nominate</strong> a person to exercise these rights if you die or become unable to.</li>
          <li><strong>Raise a grievance</strong> with our Grievance Officer, and then with the Data Protection Board of India if unresolved.</li>
        </ul>
        <p>To use these rights, email <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a>. We may ask you to verify your identity first.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Our matrimony services are only for people aged 18 and above, and we do not knowingly collect data from children. If you believe a child
        has created an account, report it to <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a> and we will remove it. See our{" "}
        <Link to="/child-safety">Child Safety Standards</Link>.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>We will post any changes on this page and update the date above. For significant changes, we will also notify you in the app or by SMS.</p>,
  },
  {
    id: "grievance",
    title: "Grievance Officer",
    body: (
      <p>
        <strong>{company.grievanceOfficer.name}</strong><br />
        {company.legalEntity}, {fullAddress()}<br />
        Email: <a href={`mailto:${company.grievanceOfficer.email}`}>{company.grievanceOfficer.email}</a><br />
        We acknowledge complaints within 24 hours and resolve them within 15 days.
      </p>
    ),
  },
];

export default function Privacy() {
  return <LegalPage title="Privacy Policy" intro={`How ${company.brand} collects, uses and protects your personal data across all our apps.`} sections={sections} />;
}
