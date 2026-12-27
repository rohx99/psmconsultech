// Company and app details used across every page.
// Legal details are copied from the GST certificate (REG-06) and the Udyam certificate. PSM Consultech is a
// sole proprietorship, so it has no CIN: the legal name is the proprietor's and "PSM Consultech" is the trade name.
// Keep the name and address exactly as on the GST certificate (D-U-N-S, Google Play, Razorpay and DLT check this).

export const company = {
  brand: "PSM Consultech",
  legalName: "Kalpeshbhai Shanabhai Valand", // proprietor, as on the GST certificate
  constitution: "Sole proprietorship",
  legalEntity: "PSM Consultech (Proprietor: Kalpeshbhai Shanabhai Valand)", // used in policies and the footer
  tagline: "Technology that brings communities closer",
  domain: "psmconsultech.com",
  url: "https://psmconsultech.com",
  founded: "2023",
  gstin: "24AEAPV8835N1ZU",
  udyam: "UDYAM-GJ-22-0271487", // MSME (Micro), services
  address: {
    line1: "12th Floor, 1201, Pal Residency",
    line2: "Bhimrad Althan Road, Bhimrad",
    city: "Surat",
    state: "Gujarat",
    pincode: "395007",
    country: "India",
  },
  email: "info@psmconsultech.com",
  supportEmail: "support@psmconsultech.com",
  privacyEmail: "privacy@psmconsultech.com",
  phone: "+91 9769663301",
  hours: "Monday to Saturday, 10:00 am – 6:00 pm IST",
  jurisdiction: "Surat", // courts for the Terms
  grievanceOfficer: {
    name: "Kalpeshbhai Shanabhai Valand",
    email: "grievance@psmconsultech.com",
  },
  policiesUpdated: "27 December 2026",
};

export const fullAddress = (a = company.address) =>
  [a.line1, a.line2, `${a.city}, ${a.state} ${a.pincode}`, a.country].join(
    ", ",
  );

// Apps published by the company. Each live app needs its own privacy, deletion and support links in the stores.
export const apps = [
  {
    slug: "sagpan",
    name: "Sagpan",
    category: "Matrimony",
    status: "live", // "live" | "soon"
    url: "https://sagpan.psmconsultech.com",
    summary:
      "A community-first matrimony platform built with samaj organisations: verified profiles, family-friendly matchmaking, samuh lagan events and secure chat.",
    features: [
      "Profiles visible only to the communities you choose",
      "Requests, shortlists and chat only between accepted members",
      "Samaj panels for community organisations",
      "Samuh lagan registrations and event donations",
      "Mobile OTP login, no passwords",
    ],
    accent: "from-amber-400/30 to-rose-400/20",
  },
];

export const liveApps = apps.filter((a) => a.status === "live");
