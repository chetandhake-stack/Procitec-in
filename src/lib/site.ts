export const tenantLoginHref = "https://eam.procitec.io/login";

export const siteConfig = {
  name: "Procitec",
  legalName: "Procitec Solutions Pvt Ltd",
  registration: {
    name: "PROCITEC SOLUTIONS PRIVATE LIMITED",
    year: "2021",
    gstin: "27AAMCP5355J1ZW",
    cin: "U31909PN2021PTC206943",
  },
  profiles: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/procitecsolutionspvtltd" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UCWB5eyI3RjO9wO4_mJukeqQ" },
    { label: "Instagram", href: "https://www.instagram.com/procitec/" },
    { label: "Procitec on Google", href: "https://share.google/CiJYHussFqWT78BqV" },
  ],
  shortName: "Procitec",
  logo: {
    src: "/apps/icons/Procitec%20Logo.svg",
    monochromeSrc: "/apps/icons/procitec-monochrome.svg",
    alt: "Procitec logo",
  },
  description:
    "Procitec develops industrial software and connected equipment technologies for asset maintenance, field service, energy management and operational visibility.",
  primaryCta: {
    label: "Open EAM",
    href: "https://eam.procitec.io/",
  },
  contact: {
    email: "connect@procitec.in",
    telephone: "+919822117755",
    address: {
      streetAddress: "Sai Marigold, Deepmala Society, Pimple Saudagar",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411027",
      addressCountry: "IN",
    },
  },
} as const;

export const applicationsOnly = process.env.PROCITEC_APPLICATIONS_ONLY === "1";
export const enquirySubjects = {
  eam: "Procitec EAM demo or onboarding",
  fsm: "Procitec FSM demo or onboarding",
  dashflow: "Procitec DashFlow demo or onboarding",
  ems: "Procitec EMS enquiry",
  project: "Procitec equipment connectivity or project enquiry",
} as const;

export function enquiryMailto(topic: keyof typeof enquirySubjects) {
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(enquirySubjects[topic])}`;
}

export function enquiryHref(topic: keyof typeof enquirySubjects) {
  return applicationsOnly ? enquiryMailto(topic) : `/contact/#${topic}-enquiry`;
}
