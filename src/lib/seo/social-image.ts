import type { ImageMetadata } from "astro";
import { shareCardName, shareCards } from "./share-cards";

const images = import.meta.glob<ImageMetadata>("/.astro/share-cards/*.jpg", { eager: true, import: "default" });

export function getSocialImage(path: string) {
  const card = shareCards[path];
  const image = images[`/.astro/share-cards/${shareCardName(path)}.jpg`];
  if (!card || !image) throw new Error(`Missing share card for ${path}`);
  return {
    asset: image,
    path: image.src,
    alt: `${card.label}. ${card.headline.join(" ")} ${card.description}`,
    metadata: { width: image.width, height: image.height, mimeType: "image/jpeg" },
  };
}
