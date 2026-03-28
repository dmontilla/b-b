import { writeFileSync } from 'fs';

const BASE = 'http://localhost:3000';
const PAGES = [
  { label: 'Home', path: '/es' },
  { label: 'Services', path: '/es/services' },
  { label: 'Locations', path: '/es/locations' },
  { label: 'Somos BB', path: '/es/somos-bb' },
  { label: 'Contact', path: '/es/contact' },
  { label: 'Contact Customer', path: '/es/contactCustomer' },
  { label: 'Contact Mail', path: '/es/contactmail' },
  { label: 'Envio CV', path: '/es/enviodatosCV' },
];

async function fetchPage(path) {
  const res = await fetch(BASE + path);
  return res.text();
}

function extractStyles(html) {
  const styleRe = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  const styles = [];
  let m;
  while ((m = styleRe.exec(html)) !== null) {
    styles.push(m[1]);
  }
  return styles.join('\n');
}

function extractBody(html) {
  const m = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return m ? m[1] : html;
}

async function fetchInlineCSS(html) {
  const linkRe = /<link[^>]+rel=["']stylesheet["'][^>]+href=["']([^"']+)["'][^>]*>/gi;
  const cssChunks = [];
  let m;
  while ((m = linkRe.exec(html)) !== null) {
    const href = m[1];
    const url = href.startsWith('http') ? href : BASE + href;
    try {
      const res = await fetch(url);
      if (res.ok) cssChunks.push(await res.text());
    } catch {}
  }
  return cssChunks.join('\n');
}

async function main() {
  console.log('Fetching pages...');

  // Get first page to extract shared CSS
  const firstHtml = await fetchPage(PAGES[0].path);
  const sharedCSS = await fetchInlineCSS(firstHtml);
  const inlineStyles = extractStyles(firstHtml);

  const sections = [];
  for (const page of PAGES) {
    console.log(`  → ${page.label}`);
    const html = await fetchPage(page.path);
    const body = extractBody(html);
    const pageStyles = extractStyles(html);
    sections.push(`
      <section id="page-${page.label.toLowerCase().replace(/\s+/g, '-')}" class="page-section">
        <div class="page-label">${page.label}</div>
        <style>${pageStyles}</style>
        ${body}
      </section>
    `);
  }

  const toc = PAGES.map(p =>
    `<li><a href="#page-${p.label.toLowerCase().replace(/\s+/g, '-')}">${p.label}</a></li>`
  ).join('\n');

  const output = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>BB Global – Full Preview</title>
<style>
${sharedCSS}
${inlineStyles}
* { box-sizing: border-box; }
body { margin: 0; font-family: sans-serif; }
.toc {
  position: fixed; top: 0; left: 0; width: 180px; height: 100vh;
  background: #001839; color: #8af8c4; padding: 20px 12px;
  overflow-y: auto; z-index: 9999; font-size: 13px;
}
.toc h2 { color: #fff; font-size: 14px; margin-bottom: 12px; }
.toc ul { list-style: none; padding: 0; margin: 0; }
.toc li { margin-bottom: 8px; }
.toc a { color: #8af8c4; text-decoration: none; }
.toc a:hover { text-decoration: underline; }
.main-content { margin-left: 180px; }
.page-section { border-bottom: 3px solid #8af8c4; position: relative; }
.page-label {
  position: absolute; top: 8px; right: 12px;
  background: #8af8c4; color: #001839;
  font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px;
  z-index: 100;
}
</style>
</head>
<body>
<nav class="toc">
  <h2>Pages</h2>
  <ul>${toc}</ul>
</nav>
<div class="main-content">
${sections.join('\n')}
</div>
</body>
</html>`;

  writeFileSync('preview-all-pages.html', output, 'utf8');
  const kb = Math.round(output.length / 1024);
  console.log(`\n✓ preview-all-pages.html written (${kb} KB)`);
}

main().catch(console.error);
