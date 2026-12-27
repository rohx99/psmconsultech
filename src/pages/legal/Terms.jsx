import { Link } from "react-router-dom";
import LegalPage from "../../components/LegalPage.jsx";
import { company, fullAddress, liveApps } from "../../site.js";

const appNames = liveApps.map((a) => a.name).join(", ");

const sections = [
  {
    id: "agreement",
    title: "Agreement",
    body: (
      <p>
        These Terms & Conditions ("Terms") are a legal agreement between you and <strong>{company.legalEntity}</strong> for the use of our
        websites and apps, including <strong>{appNames}</strong> (the "Services"). By creating an account or using the Services you accept
        these Terms and our <Link to="/privacy-policy">Privacy Policy</Link>. If you do not agree, please do not use the Services.
      </p>
    ),
  },
  {
    id: "eligibility",
    title: "Who can use the Services",
    body: (
      <ul>
        <li>You must be at least <strong>18 years old</strong>. Matrimony services are meant only for people who are legally able to marry under Indian law, or who will be when the marriage takes place.</li>
        <li>You must be single, divorced, widowed or legally separated (awaiting divorce) when you create a matrimony profile.</li>
        <li>You must not have been removed from the Services before, and must not be barred by law from using them.</li>
        <li>A parent, sibling or guardian may create and manage a profile on behalf of an adult family member, but only with that person's consent.</li>
      </ul>
    ),
  },
  {
    id: "account",
    title: "Your account",
    body: (
      <ul>
        <li>You sign in with a one-time password sent to your mobile number. Keep your phone and OTPs private: you are responsible for activity on your account.</li>
        <li>The information in your profile must be true, current and your own. Photos must be recent and of you.</li>
        <li>One person may have only one account.</li>
        <li>You can switch your profile off, or delete your account at any time (see <Link to="/delete-account">Delete Account</Link>).</li>
      </ul>
    ),
  },
  {
    id: "conduct",
    title: "Rules of conduct",
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Create fake profiles, impersonate anyone, or misstate your age, marital status, income or identity.</li>
          <li>Harass, threaten, abuse, stalk or discriminate against other users, or ask them for money.</li>
          <li>Post sexual, obscene, hateful, violent or illegal content, or any content involving minors.</li>
          <li>Use the Services for dating unrelated to marriage, commercial purposes, advertising or marriage brokerage without our permission.</li>
          <li>Copy, scrape or collect other users' data, or share another user's contact details outside the Services without their consent.</li>
          <li>Interfere with the Services: hacking, overloading, spreading malware or getting around security limits.</li>
        </ul>
        <p>Users can report or block any profile. We may review reports, remove content and suspend or delete accounts that break these rules, and report illegal activity to authorities.</p>
      </>
    ),
  },
  {
    id: "matches",
    title: "Matches and your own judgement",
    body: (
      <>
        <p>
          We provide a platform for families and individuals to find and contact potential matches. We do not arrange marriages and we do{" "}
          <strong>not guarantee</strong> a match, a marriage, or the truth of what other users say about themselves.
        </p>
        <p>
          Verification, where offered, reduces risk but cannot remove it. Before any commitment, verify the other person's details yourself,
          involve your family, meet in safe public places, and never send money to anyone you met on the Services.
        </p>
      </>
    ),
  },
  {
    id: "communities",
    title: "Samaj organisations and events",
    body: (
      <ul>
        <li>Community (samaj) organisations that partner with us can view and manage profiles of users in their community, and can block users who break the rules.</li>
        <li>Samuh lagan and community events are organised by the respective samaj, which is responsible for the event, its fees and its arrangements.</li>
        <li>Donations made through an event page are paid directly to the organising samaj's account. We are not a party to those donations, and refunds are handled by the samaj.</li>
      </ul>
    ),
  },
  {
    id: "payments",
    title: "Paid plans",
    body: (
      <ul>
        <li>Some features need a paid membership plan. Prices, durations and features are shown before you pay, and include applicable taxes unless stated otherwise.</li>
        <li>Payments are processed by our payment partners. A plan starts once the payment is confirmed, and ends on the date shown in your account.</li>
        <li>Plans are personal and can't be transferred. Upgrading during a plan gives credit for the unused part of the current plan, as shown before payment.</li>
        <li>Plans do not renew automatically unless the app clearly says so when you buy.</li>
        <li>Refunds and cancellations follow our <Link to="/refund-policy">Refund & Cancellation Policy</Link>.</li>
      </ul>
    ),
  },
  {
    id: "content",
    title: "Your content and our rights",
    body: (
      <>
        <p>
          You keep ownership of the photos, text and messages you add. You give us a limited, non-exclusive, royalty-free licence to store,
          display and process that content only to run the Services, as described in our Privacy Policy. This licence ends when you delete the
          content or your account, except for copies we must keep by law.
        </p>
        <p>
          The Services, their design, software, names and logos belong to {company.brand} and may not be copied or used without written
          permission.
        </p>
      </>
    ),
  },
  {
    id: "termination",
    title: "Suspension and termination",
    body: (
      <p>
        We may suspend or close an account that breaks these Terms or the law, puts other users at risk, or is inactive for a long time. Where
        appropriate we will tell you why. A paid plan on an account closed for breaking these Terms is not refunded. You can stop using the
        Services and delete your account at any time.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Disclaimers and liability",
    body: (
      <>
        <p>
          The Services are provided "as is" and "as available". We work to keep them secure and running, but do not promise they will always be
          uninterrupted or error-free.
        </p>
        <p>
          To the extent the law allows, we are not liable for the conduct of any user, on or off the Services, or for indirect or consequential
          losses. Our total liability for any claim is limited to the amount you paid us in the 12 months before the claim. Nothing in these
          Terms limits rights you have under consumer protection law.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Governing law and disputes",
    body: (
      <p>
        These Terms are governed by the laws of India. Please contact our Grievance Officer first: most issues are resolved quickly. Any dispute
        that can't be resolved will be subject to the exclusive jurisdiction of the courts at {company.jurisdiction}, India.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Changes and contact",
    body: (
      <p>
        We may update these Terms. We will post changes here and, for important changes, notify you in the app. Continuing to use the Services
        means you accept the updated Terms. Contact: <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a> · Grievance Officer:{" "}
        {company.grievanceOfficer.name}, <a href={`mailto:${company.grievanceOfficer.email}`}>{company.grievanceOfficer.email}</a> ·{" "}
        {fullAddress()}.
      </p>
    ),
  },
];

export default function Terms() {
  return <LegalPage title="Terms & Conditions" intro={`The rules for using apps and websites by ${company.brand}.`} sections={sections} />;
}
