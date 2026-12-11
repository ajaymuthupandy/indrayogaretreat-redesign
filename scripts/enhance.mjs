// Re-encodes the original site images at higher quality: upscales small ones with lanczos3,
// applies a light unsharp mask, writes WebP q92 to public/img. Originals kept in assets-original/.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const src = 'public/images', out = 'public/img', bak = 'assets-original';
fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(bak, { recursive: true });
for (const f of fs.readdirSync(src)) {
  const p = path.join(src, f);
  fs.copyFileSync(p, path.join(bak, f));
  const img = sharp(p, { failOn: 'none' });
  const { width, height } = await img.metadata();
  const long = Math.max(width, height);
  const target = f.startsWith('herobg') || f.startsWith('aboutbg') ? 2400 : 1800;
  let pipe = sharp(p, { failOn: 'none' });
  if (long < target) pipe = pipe.resize({ width: width >= height ? target : undefined, height: height > width ? target : undefined, kernel: 'lanczos3' });
  await pipe.sharpen({ sigma: 0.7, m1: 0.6, m2: 1.4 }).modulate({ saturation: 1.04 }).webp({ quality: 92, effort: 5 })
    .toFile(path.join(out, f.replace(/\.(webp|avif)$/, '.webp')));
  console.log(f, `${width}x${height}`, '->', long < target ? `upscaled to ${target}` : 'kept size');
}
