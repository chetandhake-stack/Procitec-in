import { products } from "./content/catalogue";

export const mainNavigation = [
  { label: "Applications", href: "/apps/" },
  { label: "Platform", href: "/apps/platform/" },
  { label: "Support", href: "/apps/support/" },
  { label: "Contact", href: "/apps/contact/" },
] as const;

export const footerNavigation = [...mainNavigation] as const;

export const productNavigation = products.map((product) => ({
  label: product.name,
  href: product.slug === "eam" ? product.primaryCta.href : `/apps/${product.slug}/`,
}));
