/**
 * scripts/generate_full_sitemap.js
 * Generates an exhaustive, high-priority sitemap.xml for all 217+ valid HTML pages.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const TODAY = '2026-11-29';

function getHtmlFiles(dir, list = []) {
  for (const item of fs.readdirSync(dir)) {
    if (['node_modules', '.git', 'dist', 'scripts', '.gemini'].includes(item)) continue;
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) {
      getHtmlFiles(full, list);
    } else if (item.endsWith('.html')) {
      list.push(full);
    }
  }
  return list;
}

const htmlFiles = getHtmlFiles(ROOT_DIR);
console.log(`Scanning ${htmlFiles.length} HTML files for sitemap inclusion...`);

const entries = [];

for (const f of htmlFiles) {
  const rel = path.relative(ROOT_DIR, f).replace(/\\/g, '/');
  const content = fs.readFileSync(f, 'utf8');

  // Skip redirect stubs
  if (content.includes('http-equiv="refresh"')) continue;
  // Skip 404
  if (rel === '404.html') continue;

  let loc;
  let priority = '0.80';
  let changefreq = 'weekly';

  if (rel === 'index.html') {
    loc = 'https://sshdesktop.com/';
    priority = '1.00';
    changefreq = 'daily';
  } else if (rel === 'blog/index.html') {
    loc = 'https://sshdesktop.com/blog/';
    priority = '0.95';
    changefreq = 'daily';
  } else if (rel === 'docs/index.html') {
    loc = 'https://sshdesktop.com/docs/';
    priority = '0.95';
    changefreq = 'daily';
  } else if (rel === 'alternatives/index.html') {
    loc = 'https://sshdesktop.com/alternatives/';
    priority = '0.95';
    changefreq = 'daily';
  } else if (rel.startsWith('alternatives/')) {
    loc = `https://sshdesktop.com/${rel}`;
    priority = '0.85';
    changefreq = 'weekly';
  } else if (rel.startsWith('docs/')) {
    loc = `https://sshdesktop.com/${rel}`;
    priority = '0.85';
    changefreq = 'weekly';
  } else if (rel.startsWith('blog/')) {
    loc = `https://sshdesktop.com/${rel}`;
    priority = '0.80';
    changefreq = 'weekly';
  } else if (['apps.html', 'features.html', 'pricing.html', 'download.html', 'cloud-desktop.html', 'terminal.html', 'sftp-client.html'].includes(rel)) {
    loc = `https://sshdesktop.com/${rel}`;
    priority = '0.90';
    changefreq = 'weekly';
  } else if (['privacy.html', 'terms.html', 'contact.html', 'about.html', 'changelog.html', 'faq.html'].includes(rel)) {
    loc = `https://sshdesktop.com/${rel}`;
    priority = '0.60';
    changefreq = 'monthly';
  } else {
    loc = `https://sshdesktop.com/${rel}`;
    priority = '0.80';
    changefreq = 'weekly';
  }

  // Extract page title for image title or metadata
  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') : 'SSH Desktop';

  entries.push({
    loc,
    priority,
    changefreq,
    title,
    rel
  });
}

// Sort: Homepage first, then by priority descending, then by loc
entries.sort((a, b) => {
  if (a.loc === 'https://sshdesktop.com/') return -1;
  if (b.loc === 'https://sshdesktop.com/') return 1;
  const pDiff = parseFloat(b.priority) - parseFloat(a.priority);
  if (pDiff !== 0) return pDiff;
  return a.loc.localeCompare(b.loc);
});

let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n  <!-- SSH Desktop Canonical XML Sitemap - Updated ${TODAY} -->\n`;

for (const item of entries) {
  xml += `  <url>\n    <loc>${item.loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${item.changefreq}</changefreq>\n    <priority>${item.priority}</priority>\n    <image:image>\n      <image:loc>https://sshdesktop.com/assets/images/og-image.png</image:loc>\n      <image:title>${item.title}</image:title>\n    </image:image>\n  </url>\n`;
}

xml += `</urlset>\n`;

fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), xml, 'utf8');
console.log(`✅ Generated comprehensive sitemap.xml with ${entries.length} URLs (all with fresh lastmod ${TODAY})!`);
