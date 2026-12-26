import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST_DIR = join(process.cwd(), 'dist');
const template = await readFile(join(DIST_DIR, 'index.html'), 'utf-8');

const pages = [
  {
    route: 'clips',
    title: 'Clips & Highlights — Raveoley',
    description:
      'Explore Raveoley’s Heavy flamethrower showcase scenes and jump straight into verified gameplay clips on Medal.',
    canonical: 'https://raveoley.com/clips',
  },
  {
    route: 'about',
    title: 'The Legend — Raveoley',
    description:
      'Meet Raveoley: the silver mullet, yellow headband, yellow suit, and Heavy flamethrower philosophy in THE FINALS.',
    canonical: 'https://raveoley.com/about',
  },
  {
    route: 'contact',
    title: 'Squad Up — Raveoley',
    description:
      'Send a squad-up request, 1v1 challenge, or clip collaboration note to Raveoley, or head straight to Medal.',
    canonical: 'https://raveoley.com/contact',
  },
];

for (const page of pages) {
  let html = template;
  html = html.replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${page.description}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${page.canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${page.title}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${page.description}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${page.canonical}" />`
  );

  const dir = join(DIST_DIR, page.route);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), html, 'utf-8');
  console.log(`Prerendered /${page.route}/index.html`);
}
