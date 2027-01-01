// Turns every photo in the folders below into a light WebP under public/images. Runs before `npm run dev` and
// `npm run build`, and skips photos that have not changed. With `trim`, only a thin stray edge is removed
// (soft fades that belong to a photo are kept); exports that are already cropped to size are left whole.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const folders = [{ name: "home", trim: true }, { name: "about-us", trim: false }];
let made = 0;
for (const { name, trim } of folders) {
  const from = `public/${name}`, to = `public/images/${name}`;
  await mkdir(to, { recursive: true });
  for (const file of await readdir(from)) {
    if (!/\.(png|jpe?g|webp|avif)$/i.test(file)) continue;
    const src = path.join(from, file), out = path.join(to, `${path.parse(file).name}.webp`);
    const [a, b] = await Promise.all([stat(src), stat(out).catch(() => null)]);
    if (b && b.mtimeMs > a.mtimeMs) continue;
    if (!trim) {
      await sharp(src).rotate().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 84, smartSubsample: true }).toFile(out);
      made++;
      continue;
    }
    const { data, info: { width: w, height: h } } = await sharp(src).rotate().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const alpha = (x, y) => data[(y * w + x) * 4 + 3];
    const row = (y) => { let s = 0; for (let x = 0; x < w; x++) s += alpha(x, y); return s / w; };
    const col = (x) => { let s = 0; for (let y = 0; y < h; y++) s += alpha(x, y); return s / h; };
    // Wider than this is a deliberate fade, so leave that side alone.
    const edge = 6;
    let l = 0, r = w - 1, t = 0, d = h - 1;
    while (l < edge && col(l) < 215) l++;
    while (r > w - 1 - edge && col(r) < 215) r--;
    while (t < edge && row(t) < 215) t++;
    while (d > h - 1 - edge && row(d) < 215) d--;
    l += 2; t += 2; r -= 2; d -= 2;
    await sharp(data, { raw: { width: w, height: h, channels: 4 } })
      .extract({ left: l, top: t, width: r - l + 1, height: d - t + 1 })
      .resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 84, smartSubsample: true }).toFile(out);
    made++;
  }
}
console.log(`Photos ready (${made} updated).`);
