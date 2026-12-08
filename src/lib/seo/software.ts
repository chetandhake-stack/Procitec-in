import { siteConfig } from "../site";
import type { ProductContent } from "../types/app";

export function softwareIdentity(product: ProductContent, site: URL | undefined) {
  const url = new URL(`/apps/${product.slug}/`, site).href;
  return {
    "@id": url + "#software",
    "@type": product.slug === "dashflow" ? "SoftwareApplication" : "WebApplication",
    name: `${siteConfig.name} ${product.name}`,
    url,
  };
}
