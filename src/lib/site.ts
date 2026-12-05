export const siteConfig = {
  name: "Procitec",
  shortName: "Procitec",
  logo: {
    src: "/apps/icons/Procitec%20Logo.svg",
    monochromeSrc: "/apps/icons/procitec-monochrome.svg",
    alt: "Procitec logo",
  },
  description:
    "Product platform website for Procitec applications including EAM, EMS, FSM, DashFlow, and future industrial software products.",
  primaryCta: {
    label: "Open EAM",
    href: "https://eam.procitec.io/",
  },
  secondaryCta: {
    label: "View Applications",
    href: "/apps/#applications",
  },
  contact: {
    email: "connect@procitec.in",
  },
} as const;

export const applicationsOnly = process.env.PROCITEC_APPLICATIONS_ONLY === "1";
export const applicationEnquiryHref = applicationsOnly
  ? `mailto:${siteConfig.contact.email}?subject=Procitec%20application%20enquiry`
  : "/contact/#application-enquiries";
