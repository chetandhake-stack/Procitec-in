import { products } from "../content/catalogue";
import { siteConfig } from "../site";

const brand = siteConfig.name;
const brandLabels = new Set([brand, ...products.map(({ name }) => `${brand} ${name}`)]);

export function openGraphTitle(title: string, pathname: string): string {
  const [, section, slug] = pathname.split("/");
  const product = section === "apps" ? products.find((item) => item.slug === slug) : undefined;
  const suffix = product ? `${brand} ${product.name}` : brand;

  const parts = title.split("|");
  while (parts.length > 1 && brandLabels.has(parts[parts.length - 1].trim())) {
    parts.pop();
  }
  return `${parts.join("|").trimEnd()} | ${suffix}`;
}
