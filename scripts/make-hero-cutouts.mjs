// Détoure les planches du hero (fleurs sur fond blanc) : le fond est retiré
// par propagation depuis les bords, puis le liseré est adouci pour éviter
// tout halo clair. Les planches dont le JPG contient un damier de fausse
// transparence sont volontairement exclues de la sélection.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "public/images/slide-flowers";
const OUT = "public/images/hero-cutouts";
const LIGHT = 202; // seuil de clarté du fond (inclut les ombres douces)
const CHROMA = 16; // écart max entre canaux pour rester "neutre"

const files = ["slide-01", "slide-02", "slide-03", "slide-06"];

await mkdir(OUT, { recursive: true });

for (const name of files) {
  const { data, info } = await sharp(`${SRC}/${name}.jpg`)
    .flatten({ background: "#ffffff" })
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const total = width * height;

  const isBackgroundLike = (index) => {
    const r = data[index];
    const g = data[index + 1];
    const b = data[index + 2];
    const min = Math.min(r, g, b);
    const max = Math.max(r, g, b);
    return min >= LIGHT && max - min <= CHROMA;
  };

  const isBackground = new Uint8Array(total);
  const stack = [];
  for (let x = 0; x < width; x += 1) {
    stack.push(x, (height - 1) * width + x);
  }
  for (let y = 0; y < height; y += 1) {
    stack.push(y * width, y * width + width - 1);
  }

  while (stack.length) {
    const p = stack.pop();
    if (p === undefined || isBackground[p]) continue;
    if (!isBackgroundLike(p * channels)) continue;
    isBackground[p] = 1;
    const x = p % width;
    const y = (p - x) / width;
    if (x > 0) stack.push(p - 1);
    if (x + 1 < width) stack.push(p + 1);
    if (y > 0) stack.push(p - width);
    if (y + 1 < height) stack.push(p + width);
  }

  const mask = Buffer.alloc(total);
  for (let p = 0; p < total; p += 1) {
    mask[p] = isBackground[p] ? 0 : 255;
  }

  const blurred = await sharp(mask, { raw: { width, height, channels: 1 } })
    .blur(1.2)
    .extractChannel(0)
    .raw()
    .toBuffer();
  if (blurred.length !== total) {
    throw new Error(`masque inattendu : ${blurred.length} octets pour ${total} pixels`);
  }

  const withAlpha = await sharp(data, { raw: { width, height, channels } })
    .joinChannel(blurred, { raw: { width, height, channels: 1 } })
    .png()
    .toBuffer();

  await sharp(withAlpha)
    .trim({ threshold: 2 })
    .resize({ width: 680, height: 680, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 90, effort: 6 })
    .toFile(`${OUT}/${name}.webp`);

  console.log(name, "ok");
}
