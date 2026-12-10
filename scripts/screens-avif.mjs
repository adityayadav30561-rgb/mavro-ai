/*
 * AVIF copies of the product screens (src/assets/screens/**): name.avif and name@2x.avif beside each name.webp and
 * name@2x.webp, about 40% smaller at the same look (docs/SPEED-PLAN.md, Phase 4). src/components/Screen.tsx serves
 * them first, with the WebP as the fallback. `npm run shots` writes both formats for new captures; this script fills
 * in AVIF for screens that have none, or whose WebP is newer:
 *
 *   node scripts/screens-avif.mjs
 */
import { existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const dir = path.join(root, 'src/assets/screens');
export const avif = { small: { quality: 55, effort: 4 }, large: { quality: 50, effort: 2 } };

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const smalls = walk(dir).filter((f) => f.endsWith('.webp') && !f.endsWith('@2x.webp'));
const stale = (out, src) => !existsSync(out) || statSync(out).mtimeMs < statSync(src).mtimeMs;

let made = 0;
const jobs = [];
for (const small of smalls) {
  const base = small.slice(0, -'.webp'.length);
  const large = `${base}@2x.webp`;
  const hasLarge = existsSync(large);
  const width = (await sharp(small).metadata()).width;
  // The 1x AVIF is made from the 2x file when there is one: one lossy step fewer.
  if (stale(`${base}.avif`, small)) jobs.push(() => sharp(hasLarge ? large : small).resize(width).avif(avif.small).toFile(`${base}.avif`));
  if (hasLarge && stale(`${base}@2x.avif`, large)) jobs.push(() => sharp(large).avif(avif.large).toFile(`${base}@2x.avif`));
}
// Four at a time.
for (let i = 0; i < jobs.length; i += 4) {
  await Promise.all(jobs.slice(i, i + 4).map((job) => job()));
  made += Math.min(4, jobs.length - i);
  if (made % 40 < 4) console.log(`${made}/${jobs.length}`);
}
console.log(`screens-avif: ${made} written`);
