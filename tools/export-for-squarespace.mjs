// ============================================================================
// EXPORT FOR SQUARESPACE
// ----------------------------------------------------------------------------
// What it does:
//   Reads the four pages (index, lessons, about, contact) and writes every
//   section into its own small file, ready to paste into a Squarespace Code
//   Block. It also copies the stylesheet for Squarespace's Custom CSS box.
//
// How to run (in a terminal, inside this project folder):
//   node tools/export-for-squarespace.mjs
//
// Output (the folder is wiped and rebuilt every time):
//   squarespace-export/custom-css.css
//   squarespace-export/images/   (copy of your images folder)
//   squarespace-export/home/01-hero.html, 02-how-it-works.html, ...
//   squarespace-export/lessons/...   about/...   contact/...
//
// What gets removed or changed automatically:
//   - Anything between <!-- PREVIEW-ONLY ... --> and <!-- /PREVIEW-ONLY -->
//     (the fake header, footer, photo box and sample form).
//   - Links such as href="contact.html" become href="/contact", the
//     addresses Squarespace will use.
// ============================================================================

import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'squarespace-export');

// Google Fonts address (headings: Bricolage Grotesque, body: Figtree).
// Keep it identical to the <link> in the <head> of each page.
const FONT_URL =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=Figtree:wght@400;500;600&display=swap';

// Source page file  ->  folder name in the export.
const PAGES = {
  'index.html': 'home',
  'lessons.html': 'lessons',
  'about.html': 'about',
  'contact.html': 'contact',
};

// Local link  ->  Squarespace address. Change these if you use different URLs.
const LINKS = {
  'index.html': '/',
  'lessons.html': '/dersler',
  'about.html': '/hakkimda',
  'contact.html': '/iletisim',
};

const PREVIEW_ONLY = /<!-- PREVIEW-ONLY[^>]*-->[\s\S]*?<!-- \/PREVIEW-ONLY -->\s*/g;
const SECTION = /<!-- SECTION: ([\w-]+) -->\s*([\s\S]*?)\s*<!-- \/SECTION -->/g;

function fixLinks(html) {
  return html.replace(/href="([\w-]+\.html)"/g, (match, file) =>
    LINKS[file] ? `href="${LINKS[file]}"` : match,
  );
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

// The font line must be the very first thing in the CSS, so it is added here.
const css = readFileSync(join(root, 'css', 'site.css'), 'utf8');
writeFileSync(join(outDir, 'custom-css.css'), `@import url('${FONT_URL}');\n\n${css}`);

// Copy the images folder so you have your photos next to the code in one place.
// NOTE: a Code Block cannot read files from your computer. Before pasting, each
// <img src="images/..."> must point to a photo hosted on Squarespace
// (see README.md, "Photos").
cpSync(join(root, 'images'), join(outDir, 'images'), { recursive: true });

let count = 0;
for (const [file, folder] of Object.entries(PAGES)) {
  const html = readFileSync(join(root, file), 'utf8').replace(PREVIEW_ONLY, '');
  mkdirSync(join(outDir, folder), { recursive: true });

  let index = 0;
  for (const [, name, body] of html.matchAll(SECTION)) {
    index += 1;
    const fileName = `${String(index).padStart(2, '0')}-${name}.html`;
    writeFileSync(join(outDir, folder, fileName), fixLinks(body) + '\n');
    count += 1;
  }
}

console.log(`Done: custom-css.css and ${count} section files written to squarespace-export/`);
