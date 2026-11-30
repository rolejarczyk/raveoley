import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const OUT_DIR = join(process.cwd(), 'public', 'images');

const jobs = [
  { src: 'assets/raveoley-hero.png', out: 'hero', width: 1600, flop: false },
  { src: 'assets/raveoley-hero-mobile.jpg', out: 'hero-mobile', width: 960, flop: true },
  { src: 'assets/raveoley-action.png', out: 'action', width: 1400, flop: false },
  { src: 'assets/raveoley-vault.jpg', out: 'vault', width: 1400, flop: false },
  { src: 'assets/raveoley-portrait.png', out: 'portrait', width: 1080, flop: false },
  { src: 'assets/raveoley-mascot.png', out: 'mascot', width: 512, flop: false },
];

await mkdir(OUT_DIR, { recursive: true });

for (const job of jobs) {
  let pipeline = sharp(job.src).resize({ width: job.width, withoutEnlargement: true });
  if (job.flop) {
    pipeline = pipeline.flop();
  }
  await pipeline.clone().avif({ quality: 62, effort: 4 }).toFile(join(OUT_DIR, `${job.out}.avif`));
  await pipeline.clone().webp({ quality: 82 }).toFile(join(OUT_DIR, `${job.out}.webp`));
  console.log(`Generated ${job.out}.avif and ${job.out}.webp`);
}
