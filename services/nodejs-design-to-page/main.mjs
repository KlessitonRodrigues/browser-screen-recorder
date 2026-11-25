import { mkdir, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const DESIGN_PATH = join(ROOT, "design.svg");
const DESIGN_HOOK = "design-page";
const TO_PNG_HOOK = "to-png";
const DENSITY = Number(process.env.DENSITY ?? 96);
const MARGIN = 48;
const GAP = 96;

const HOOK_PATTERN = /<!--\s*script-hook:\s*([\w-]+)(?:\s+([^>]*?))?\s*-->/g;
const PAGE_PATTERN = /<!--\s*=+\s*PAGE\s+\d+\s*·\s*(.+?)\s*=+\s*-->/g;

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const readHooks = (svg) => {
  const hooks = [];
  for (const match of svg.matchAll(HOOK_PATTERN)) {
    hooks.push({
      name: match[1],
      argument: match[2]?.trim(),
      start: match.index,
      end: match.index + match[0].length,
    });
  }

  return hooks;
};

const readPages = (sectionStart, sectionEnd, svg) => {
  const markers = [...svg.slice(sectionStart, sectionEnd).matchAll(PAGE_PATTERN)];

  return markers.map((marker, index) => {
    const pageStart = sectionStart + marker.index;
    const pageEnd =
      index + 1 < markers.length
        ? sectionStart + markers[index + 1].index
        : sectionEnd;
    const page = svg.slice(pageStart, pageEnd);
    const group = page.match(
      /<g\s+transform="translate\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)"\s*>/,
    );
    const rect = page.match(
      /<rect\s+[^>]*x="([\d.]+)"\s+[^>]*y="([\d.]+)"\s+[^>]*width="([\d.]+)"\s+[^>]*height="([\d.]+)"/,
    );
    const label = page.match(/<text\s+[^>]*y="([\d.]+)"[^>]*>([^<]*)<\/text>/);

    if (!group || !rect) {
      return undefined;
    }

    return {
      name: slugify(marker[1]),
      title: marker[1],
      translateX: Number(group[1]),
      translateY: Number(group[2]),
      rectX: Number(rect[1]),
      rectY: Number(rect[2]),
      rectWidth: Number(rect[3]),
      rectHeight: Number(rect[4]),
      labelY: label ? Number(label[1]) : Number(rect[2]) + Number(group[2]),
    };
  }).filter(Boolean);
};

const toCrop = (page) => {
  const left = page.translateX + page.rectX;
  const top = Math.max(0, Math.min(page.translateY + page.rectY, page.labelY - 24));
  const bottom = page.translateY + page.rectY + page.rectHeight;

  return {
    left,
    top,
    width: page.rectWidth,
    height: bottom - top,
  };
};

const cropPage = async (png, crop, scale) => {
  const buffer = await sharp(png)
    .extract({
      left: Math.round(crop.left * scale),
      top: Math.round(crop.top * scale),
      width: Math.round(crop.width * scale),
      height: Math.round(crop.height * scale),
    })
    .png()
    .toBuffer();
  const meta = await sharp(buffer).metadata();

  return { buffer, width: meta.width, height: meta.height };
};

const compose = async (design, page) => {
  const width = MARGIN * 2 + design.width + GAP + page.width;
  const height = MARGIN * 2 + Math.max(design.height, page.height);

  return sharp({
    create: { width, height, channels: 3, background: "#ffffff" },
  })
    .composite([
      { input: design.buffer, left: MARGIN, top: MARGIN },
      { input: page.buffer, left: MARGIN + design.width + GAP, top: MARGIN },
    ])
    .png()
    .toBuffer();
};

const main = async () => {
  const svg = await readFile(DESIGN_PATH, "utf8");
  const hooks = readHooks(svg);
  const designHook = hooks.find((hook) => hook.name === DESIGN_HOOK);

  if (!designHook) {
    throw new Error(`Missing script-hook: ${DESIGN_HOOK}`);
  }

  const designSectionEnd =
    hooks.find((hook) => hook.start > designHook.start)?.start ?? svg.length;
  const [designPage] = readPages(designHook.end, designSectionEnd, svg);

  if (!designPage) {
    throw new Error("Design system page not found after the design-page hook");
  }

  const full = await sharp(Buffer.from(svg), { density: DENSITY }).png().toBuffer();
  const fullMeta = await sharp(full).metadata();
  const svgWidth = Number(svg.match(/<svg[^>]*width="([\d.]+)"/)?.[1] ?? fullMeta.width);
  const scale = fullMeta.width / svgWidth;
  const designCrop = await cropPage(full, toCrop(designPage), scale);

  let converted = 0;

  for (const hook of hooks.filter((item) => item.name === TO_PNG_HOOK)) {
    if (!hook.argument) {
      throw new Error("to-png hook is missing an output path");
    }

    const sectionEnd =
      hooks.find((item) => item.start > hook.start)?.start ?? svg.length;
    const pages = readPages(hook.end, sectionEnd, svg);
    const outputDir = resolve(ROOT, hook.argument);

    await mkdir(outputDir, { recursive: true });

    for (const page of pages) {
      const pageCrop = await cropPage(full, toCrop(page), scale);
      const png = await compose(designCrop, pageCrop);
      const output = join(outputDir, "content.png");

      await sharp(png).toFile(output);
      console.log(`created ${output.replace(`${ROOT}/`, "")}`);
      converted += 1;
    }
  }

  if (converted === 0) {
    console.log("No pages to convert");
  }
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
