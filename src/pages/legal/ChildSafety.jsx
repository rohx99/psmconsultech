import LegalPage from "../../components/LegalPage.jsx";
import { company, liveApps } from "../../site.js";

const appNames = liveApps.map((a) => a.name).join(", ");

// Google Play requires social and dating apps to publish standards against child sexual abuse and exploitation (CSAE).
const sections = [
  {
    id: "commitment",
    title: "Our commitment",
    body: (
      <p>
        <strong>{company.brand}</strong> has zero tolerance for child sexual abuse and exploitation (CSAE) and child sexual abuse material
        (CSAM) on any of our apps, including <strong>{appNames}</strong>. Our matrimony services are for adults only.
      </p>
    ),
  },
  {
    id: "standards",
    title: "Standards and safeguards",
    body: (
      <ul>
        <li>Only people aged 18 and above can register. Date of birth is checked at sign-up, and accounts suspected to belong to minors are removed.</li>
        <li>Any content or behaviour that sexualises, grooms, exploits or endangers a child is prohibited and leads to immediate, permanent removal.</li>
        <li>Users can report any profile, photo or message in the app. Reports involving child safety are reviewed first.</li>
        <li>Partner samaj organisations can block accounts in their community, and our team reviews them.</li>
      </ul>
    ),
  },
  {
    id: "action",
    title: "What we do when we find it",
    body: (
      <ul>
        <li>Remove the content and permanently ban the accounts involved.</li>
        <li>Preserve relevant records as required by law.</li>
        <li>Report it to the authorities, including through India's National Cybercrime Reporting Portal (cybercrime.gov.in) and to law enforcement, as required by the Protection of Children from Sexual Offences (POCSO) Act, 2012 and the Information Technology Act, 2000.</li>
        <li>Cooperate fully with law enforcement investigations.</li>
      </ul>
    ),
  },
  {
    id: "report",
    title: "How to report",
    body: (
      <>
        <p>
          Use <strong>Report</strong> on the profile or message in the app, or email our child safety contact at{" "}
          <a href={`mailto:${company.grievanceOfficer.email}`}>{company.grievanceOfficer.email}</a>. We act on child-safety reports as a priority.
        </p>
        <p>If a child is in immediate danger, call <strong>112</strong> (emergency) or <strong>1098</strong> (Childline India).</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Designated contact",
    body: (
      <p>
        Child safety point of contact: <strong>{company.grievanceOfficer.name}</strong>,{" "}
        <a href={`mailto:${company.grievanceOfficer.email}`}>{company.grievanceOfficer.email}</a>. This person is able to speak to our child safety
        practices and compliance.
      </p>
    ),
  },
];

export default function ChildSafety() {
  return <LegalPage eyebrow="Safety" title="Child Safety Standards" intro="Our standards against child sexual abuse and exploitation." sections={sections} />;
}
