export const tenantLoginHref = "https://eam.procitec.io/login";

export const siteConfig = {
  name: "Procitec",
  legalName: "Procitec Solutions Pvt Ltd",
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
export const applicationEnquiryHref = applicationsOnly
  ? `mailto:${siteConfig.contact.email}?subject=Procitec%20application%20enquiry`
  : "/contact/#application-enquiries";
