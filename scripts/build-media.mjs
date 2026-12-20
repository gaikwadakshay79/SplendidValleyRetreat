/**
 * Media pipeline. Runs before every `npm run dev` and `npm run build`.
 *
 * Reads every picture listed in content/media.json (its "src" is the original
 * file) and writes responsive variants into public/media/: one file per width
 * and format in content/build.json (AVIF and WebP by default, never enlarged),
 * plus one JPEG fallback for old browsers and link previews. Each picture's
 * size is recorded in src/data/media.manifest.json, so every <img> gets its
 * width and height and the page never shifts while pictures load.
 *
 * Generated files of pictures no longer listed are deleted. An original that
 * is not listed is reported, so nothing is published by accident.
 *
 * Usage: npm run media            (only pictures that changed)
 *        npm run media -- --force (rebuild everything, e.g. after changing build.json)
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(root, 'public', 'media');
const MANIFEST = path.join(root, 'src', 'data', 'media.manifest.json');
const readJson = async (file) => JSON.parse(await fs.readFile(path.join(root, 'content', file), 'utf8'));

const { images: library } = await readJson('media.json');
const { images: settings } = await readJson('build.json');
const WIDTHS = [...settings.widths].sort((a, b) => a - b);
const FORMATS = Object.entries(settings.formats);
const FALLBACK_WIDTH = settings.fallback.width;
const force = process.argv.includes('--force');

const exists = (file) => fs.access(file).then(() => true, () => false);

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  const entries = Object.entries(library).sort(([, a], [, b]) => (a.src < b.src ? -1 : 1));
  const manifest = {};
  const expected = new Set();
  let built = 0;
  let failed = 0;

  for (const [key, item] of entries) {
    if (!/^[a-z0-9-]+$/.test(key)) {
      console.error(`media.json: "${key}": use lowercase letters, digits and hyphens in picture names`);
      failed += 1;
      continue;
    }
    const input = path.join(root, item.src ?? `media/originals/${key}.jpg`);
    if (!(await exists(input))) {
      console.error(`media.json: "${key}": no file at ${path.relative(root, input)}`);
      failed += 1;
      continue;
    }
    const meta = await sharp(input).metadata();
    const landscape = (meta.orientation ?? 1) < 5;
    const width = landscape ? meta.width : meta.height;
    const height = landscape ? meta.height : meta.width;
    const widths = WIDTHS.filter((w) => w <= width);
    // A picture narrower than the largest size also keeps its own full width, so it stays sharp on dense screens.
    if (widths.at(-1) !== width && width < WIDTHS.at(-1)) widths.push(width);

    const srcStat = await fs.stat(input);
    const fallback = path.join(OUT, `${key}-${FALLBACK_WIDTH}.jpg`);
    const outputs = [fallback, ...widths.flatMap((w) => FORMATS.map(([format]) => path.join(OUT, `${key}-${w}.${format}`)))];
    outputs.forEach((file) => expected.add(path.basename(file)));
    const fresh = !force && (await Promise.all(outputs.map(async (output) => {
      try {
        return (await fs.stat(output)).mtimeMs >= srcStat.mtimeMs;
      } catch (error) {
        if (error.code === 'ENOENT') return false;
        throw error;
      }
    }))).every(Boolean);

    if (!fresh) {
      for (const w of widths) {
        // sharp drops EXIF and GPS data unless asked to keep it, so phone locations never leak.
        const resized = sharp(input).rotate().resize({ width: w, withoutEnlargement: true });
        for (const [format, options] of FORMATS) {
          await resized.clone().toFormat(format, options).toFile(path.join(OUT, `${key}-${w}.${format}`));
        }
      }
      await sharp(input)
        .rotate()
        .resize({ width: FALLBACK_WIDTH, withoutEnlargement: true })
        .jpeg({ quality: settings.fallback.quality, mozjpeg: true, progressive: true })
        .toFile(fallback);
      built += 1;
      console.log(`built   ${key} (${width}x${height}) -> ${widths.join(', ')} as ${FORMATS.map(([f]) => f).join(', ')}`);
    }
    if (!item.alt?.trim()) console.warn(`media.json: "${key}" has no alt text. Describe the picture for people who cannot see it.`);
    if (srcStat.size > 15 * 1024 * 1024) console.warn(`media.json: "${key}" is ${(srcStat.size / 1048576).toFixed(0)} MB. It works, but a smaller original keeps the repository light.`);

    manifest[key] = { width, height, widths };
  }

  // Remove generated files nothing uses any more.
  let removed = 0;
  for (const file of await fs.readdir(OUT)) {
    if (!expected.has(file) && /-\d+\.(avif|webp|jpe?g|png)$/.test(file)) {
      const key = file.replace(/-\d+\.\w+$/, '');
      if (library[key] && failed) continue;
      await fs.rm(path.join(OUT, file));
      removed += 1;
    }
  }

  // Originals nobody listed.
  const originals = path.join(root, 'media', 'originals');
  if (await exists(originals)) {
    const listed = new Set(Object.values(library).map((item) => path.resolve(root, item.src ?? '')));
    for (const file of await fs.readdir(originals)) {
      if (/\.(jpe?g|png|webp|tiff?)$/i.test(file) && !listed.has(path.join(originals, file))) {
        console.warn(`media/originals/${file} is not in content/media.json, so the site does not use it.`);
      }
    }
  }

  if (failed) {
    throw new Error(`${failed} picture${failed === 1 ? '' : 's'} in content/media.json could not be built (see above).`);
  }
  await fs.writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`${entries.length} pictures in the manifest, ${built} rebuilt${removed ? `, ${removed} unused files removed` : ''}.`);
}

/**
 * 360° panoramas: every equirectangular image (twice as wide as it is tall) in
 * media/panoramas/ becomes public/panoramas/<key>-3840.webp and -1920.webp for
 * the viewer, plus <key>-poster.jpg, a flat 16:9 crop shown before it loads.
 */
const PANO_SRC = path.join(root, 'media', 'panoramas');
const PANO_OUT = path.join(root, 'public', 'panoramas');

async function panoramas() {
  if (!(await exists(PANO_SRC))) return;
  const files = (await fs.readdir(PANO_SRC)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f)).sort();
  if (files.length === 0) return;
  await fs.mkdir(PANO_OUT, { recursive: true });
  let built = 0;

  for (const file of files) {
    const key = path.parse(file).name;
    const input = path.join(PANO_SRC, file);
    const meta = await sharp(input).metadata();
    if (Math.abs(meta.width / meta.height - 2) > 0.02) {
      console.warn(`skipped panorama ${file}: it must be equirectangular, exactly twice as wide as it is tall`);
      continue;
    }
    const poster = path.join(PANO_OUT, `${key}-poster.jpg`);
    const srcStat = await fs.stat(input);
    if (!force && (await exists(poster)) && (await fs.stat(poster)).mtimeMs >= srcStat.mtimeMs) continue;

    for (const width of [3840, 1920]) {
      await sharp(input)
        .resize({ width, height: width / 2, fit: 'fill', withoutEnlargement: false })
        .webp({ quality: 80 })
        .toFile(path.join(PANO_OUT, `${key}-${width}.webp`));
    }
    // The poster is the middle third of the panorama, looking at its centre.
    const cropWidth = Math.round(meta.width / 3);
    const cropHeight = Math.round((cropWidth * 9) / 16);
    await sharp(input)
      .extract({
        left: Math.round((meta.width - cropWidth) / 2),
        top: Math.max(0, Math.round(meta.height * 0.56 - cropHeight / 2)),
        width: cropWidth,
        height: cropHeight,
      })
      .resize({ width: 1280 })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(poster);
    built += 1;
    console.log(`built   panorama ${key}`);
  }
  console.log(`${files.length} panoramas, ${built} rebuilt.`);
}

main()
  .then(panoramas)
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
