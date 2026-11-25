import { readdir, readFile } from 'node:fs/promises';
import { dirname, join, resolve, parse } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), './');
const DENSITY = Number(process.env.DENSITY ?? 96);

const main = async () => {
  const files = await readdir(ROOT);
  const svgFiles = files.filter(file => parse(file).ext === '.svg');

  if (svgFiles.length === 0) {
    console.log('No SVG files found');
    return;
  }

  let converted = 0;

  for (const file of svgFiles) {
    const inputPath = join(ROOT, file);
    const { name } = parse(file);
    const outputPath = join(ROOT, `${name}.png`);

    const svg = await readFile(inputPath, 'utf8');
    await sharp(Buffer.from(svg), { density: DENSITY })
      .png()
      .toFile(outputPath);

    console.log(`created ${outputPath.replace(`${ROOT}/`, '')}`);
    converted++;
  }

  console.log(`Converted ${converted} files`);
};

main().catch(error => {
  console.error(error);
  process.exit(1);
});
