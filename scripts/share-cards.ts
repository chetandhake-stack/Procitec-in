import { randomUUID } from "node:crypto";
import { mkdir, rename, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import sharp, { type OverlayOptions } from "sharp";
import { shareCardName, shareCards, type ShareCard } from "../src/lib/seo/share-cards.ts";

const width = 1200;
const height = 630;
const insetX = 54;
const insetY = 50;
const logoSize = 50;
const logoGap = 12;
const columnGap = 32;

// Leave the top of the photo untouched and darken only the area behind the white type.
const bottomShade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <defs><linearGradient id="shade" x1="0%" x2="0%" y1="0%" y2="100%">
    <stop offset="52%" stop-color="#070e16" stop-opacity="0"/><stop offset="68%" stop-color="#070e16" stop-opacity=".18"/>
    <stop offset="86%" stop-color="#070e16" stop-opacity=".55"/><stop offset="100%" stop-color="#070e16" stop-opacity=".82"/>
  </linearGradient></defs><rect width="100%" height="100%" fill="url(#shade)"/></svg>`);

async function lettering(text: string, size: number, minimum: number, maxWidth: number) {
  const escaped = text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  // Measure the installed system sans face, keeping type readable across build environments.
  for (let points = size; points >= minimum; points -= 2) {
    const layer = await sharp({ text: {
      text: `<span foreground="#ffffff">${escaped}</span>`, font: `sans bold ${points}`, rgba: true, spacing: 2, align: "right",
    } }).png().toBuffer({ resolveWithObject: true });
    if (layer.info.width <= maxWidth) return layer;
  }
  throw new Error(`Shorten the share card copy or add a headline line break: ${text}`);
}

async function render(card: ShareCard, photo: string, logo: Buffer) {
  if (!card.label.trim() || !card.headline.length || card.headline.some(line => !line.trim())) {
    throw new Error(`A share card needs a name and a headline: ${card.photo}`);
  }
  const contentWidth = width - 2 * insetX;
  const label = await lettering(card.label, 40, 32, contentWidth / 2 - logoSize - logoGap);
  const brandWidth = logoSize + logoGap + label.info.width;
  const title = await lettering(card.headline.join("\n"), 52, 44, contentWidth - brandWidth - columnGap);
  if (title.info.height > height / 3) throw new Error(`Too many headline lines: ${card.headline.join(" ")}`);

  const regions = card.photoRegions ?? [undefined];
  if (!regions.length) throw new Error(`The share card needs at least one photo region: ${card.photo}`);
  const layers: OverlayOptions[] = await Promise.all(regions.map(async (region, i) => {
    const left = Math.round(i * width / regions.length);
    const right = Math.round((i + 1) * width / regions.length);
    const source = sharp(photo);
    if (region) source.extract(region);
    const input = await source.resize(right - left, height, { fit: "cover" }).png().toBuffer();
    return { input, left, top: 0 };
  }));
  const bottom = height - insetY;
  layers.push(
    { input: bottomShade, left: 0, top: 0 },
    { input: logo, left: insetX, top: bottom - logoSize },
    { input: label.data, left: insetX + logoSize + logoGap, top: bottom - Math.round((logoSize + label.info.height) / 2) },
    { input: title.data, left: width - insetX - title.info.width, top: bottom - title.info.height },
  );
  return sharp({ create: { width, height, channels: 3, background: "#ffffff" } })
    .composite(layers).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toBuffer();
}

export function shareCardIntegration(): AstroIntegration {
  return {
    name: "procitec-share-cards",
    hooks: {
      "astro:config:setup": async ({ config, addWatchFile }) => {
        const directory = new URL(".astro/share-cards/", config.root);
        const logoFile = new URL("static/apps/icons/Procitec Logo.svg", config.root);
        addWatchFile(logoFile);
        addWatchFile(new URL("src/lib/seo/share-cards.ts", config.root));
        await mkdir(directory, { recursive: true });
        const logo = await sharp(fileURLToPath(logoFile)).resize(logoSize, logoSize).png().toBuffer();
        for (const [route, card] of Object.entries(shareCards)) {
          const photo = new URL(card.photo, config.root);
          addWatchFile(photo);
          const jpeg = await render(card, fileURLToPath(photo), logo);
          const file = new URL(shareCardName(route) + ".jpg", directory);
          const temporary = new URL(randomUUID() + ".tmp", directory);
          await writeFile(temporary, jpeg);
          await rename(temporary, file);
        }
      },
    },
  };
}
