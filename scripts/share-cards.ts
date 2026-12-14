import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import sharp, { type OverlayOptions } from "sharp";
import { shareCardName, shareCards, type ShareCard } from "../src/lib/seo/share-cards.ts";

const landscapeWidth = 1200;
const landscapeHeight = 630;
const posterWidth = 1080;
const panelHeight = posterWidth / 2;
const insetX = 54;
const insetY = 50;
const logoSize = 50;
const logoGap = 12;
const columnGap = 32;

// Leave the top of the photo untouched and darken only the area behind the white type.
const bottomShade = (width: number) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${landscapeHeight}">
  <defs><linearGradient id="shade" x1="0%" x2="0%" y1="0%" y2="100%">
    <stop offset="52%" stop-color="#070e16" stop-opacity="0"/><stop offset="68%" stop-color="#070e16" stop-opacity=".18"/>
    <stop offset="86%" stop-color="#070e16" stop-opacity=".55"/><stop offset="100%" stop-color="#070e16" stop-opacity=".82"/>
  </linearGradient></defs><rect width="100%" height="100%" fill="url(#shade)"/></svg>`);

async function lettering(text: string, size: number, minimum: number, maxWidth: number,
  color = "#ffffff", align: "left" | "right" = "right") {
  const escaped = text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  // Measure the installed system sans face, keeping type readable across build environments.
  for (let points = size; points >= minimum; points -= 2) {
    const layer = await sharp({ text: {
      text: `<span foreground="${color}">${escaped}</span>`, font: `sans bold ${points}`, rgba: true, spacing: 2, align,
    } }).png().toBuffer({ resolveWithObject: true });
    if (layer.info.width <= maxWidth) return layer;
  }
  throw new Error(`Shorten the share card copy or add a headline line break: ${text}`);
}

async function render(card: ShareCard, photo: string, logo: Buffer) {
  if (!card.label.trim() || !card.headline.length || card.headline.some(line => !line.trim())) {
    throw new Error(`A share card needs a name and a headline: ${card.photo}`);
  }
  const width = card.portraitPoster ? posterWidth : landscapeWidth;
  const height = card.portraitPoster ? posterWidth : landscapeHeight;
  if (card.portraitPoster) {
    const original = await sharp(photo).metadata();
    if (original.height !== original.width || card.photoRegions) {
      throw new Error(`A campaign poster needs one complete square image: ${card.photo}`);
    }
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
    { input: bottomShade(width), left: 0, top: height - landscapeHeight },
    { input: logo, left: insetX, top: bottom - logoSize },
    { input: label.data, left: insetX + logoSize + logoGap, top: bottom - Math.round((logoSize + label.info.height) / 2) },
    { input: title.data, left: width - insetX - title.info.width, top: bottom - title.info.height },
  );
  return sharp({ create: { width, height, channels: 3, background: "#ffffff" } })
    .composite(layers);
}

async function renderPoster(photo: string, copy: NonNullable<ShareCard["portraitPoster"]>, frame: URL, icons: URL) {
  const [artwork, symbols] = await Promise.all([readFile(frame, "utf8"), readFile(icons, "utf8")]);
  const cyan = "#52e6ff";
  const panelWidth = posterWidth - 2 * insetX;
  const layers: OverlayOptions[] = [];
  const marks: string[] = [];
  function icon(name: string, x: number, y: number, size: number) {
    const id = `<symbol id="${name}"`;
    if (!/^[a-z0-9-]+$/.test(name) || !(artwork.includes(id) || symbols.includes(id))) {
      throw new Error(`Unknown campaign icon: ${name}`);
    }
    marks.push(`<use xlink:href="#${name}" x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}"/>`);
  }
  function centred(layer: Awaited<ReturnType<typeof lettering>>, x: number, y: number) {
    layers.push({ input: layer.data, left: Math.round(x - layer.info.width / 2), top: Math.round(y - layer.info.height / 2) });
  }

  const heading = await lettering(copy.heading, 100, 66, panelWidth);
  if (heading.info.height > 120) throw new Error("Keep the campaign heading to one line");
  if ("steps" in copy) {
    centred(heading, posterWidth / 2, 130);
    for (const [index, step] of copy.steps.entries()) {
      const x = posterWidth / 2 + (index - 1) * 328;
      marks.push(`<use xlink:href="#station" x="${x}" y="314"/>`);
      if (index > 0) marks.push(`<use xlink:href="#arrow" x="${x - 164}" y="314"/>`);
      icon(step.icon, x, 314, 82);
      const label = await lettering(step.text, 54, 44, 284);
      if (label.info.height > 66) throw new Error(`Keep each step to one line: ${step.text}`);
      centred(label, x, 438);
    }
  } else {
    const message = await lettering(copy.message, 74, 48, panelWidth, cyan);
    if (message.info.height > 100) throw new Error("Keep the supporting message to one line");
    centred(heading, posterWidth / 2, 200);
    centred(message, posterWidth / 2, 335);
  }
  for (const [index, benefit] of copy.benefits.entries()) {
    const x = index % 2 ? 639 : 107;
    const y = panelHeight + posterWidth + 144 + Math.floor(index / 2) * 198;
    icon(benefit.icon, x, y, 94);
    const label = await lettering(benefit.text, 48, 40, 322, "#ffffff", "left");
    if (label.info.height > 128) throw new Error(`Use at most two short lines for ${benefit.text}`);
    layers.push({ input: label.data, left: x + 75, top: y - Math.round(label.info.height / 2) });
  }
  // Resolve the local sprite at build time so the portrait remains a single responsive image.
  const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
    width="${posterWidth}" height="${posterWidth * 2}">
    <defs>${symbols}</defs>
    ${artwork}
    <g fill="none" stroke="${cyan}" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">
      ${marks.join("")}
    </g>
  </svg>`);
  return sharp(photo).resize(posterWidth, posterWidth)
    .extend({ top: panelHeight, bottom: panelHeight })
    .composite([{ input: background }, ...layers]).png().toBuffer();
}

async function writeAsset(file: URL, data: Buffer) {
  const temporary = new URL(randomUUID() + ".tmp", file);
  await writeFile(temporary, data);
  await rename(temporary, file);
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
          const name = shareCardName(route);
          const source = fileURLToPath(photo);
          const image = await render(card, source, logo);
          if (card.portraitPoster) {
            const frame = new URL("src/assets/campaigns/portrait-frame.svg", config.root);
            const icons = new URL("static/apps/icons/eam-at-a-glance.svg", config.root);
            addWatchFile(frame);
            addWatchFile(icons);
            const poster = await renderPoster(source, card.portraitPoster, frame, icons);
            await writeAsset(new URL(name + ".png", directory), poster);
          }
          const jpeg = await image.jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toBuffer();
          await writeAsset(new URL(name + ".jpg", directory), jpeg);
        }
      },
    },
  };
}
