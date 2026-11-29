/**
 * scripts/generate_rss_feed.js
 * Generates an RSS 2.0 Feed at feed.xml and blog/feed.xml to accelerate Google crawling.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const blogDir = path.join(ROOT_DIR, 'blog');

const blogFiles = fs.readdirSync(blogDir).filter(f => f.endsWith('.html') && f !== 'index.html');
console.log(`Processing ${blogFiles.length} blog files for RSS feed...`);

const items = [];

for (const file of blogFiles) {
  const filePath = path.join(blogDir, file);
  const content = fs.readFileSync(filePath, 'utf8');

  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  const descMatch = content.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const dateMatch = content.match(/datePublished["']:\s*["']([^"']+)["']/i) || content.match(/([0-9]{4}-[0-9]{2}-[0-9]{2})/);

  const title = titleMatch ? titleMatch[1].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') : file;
  const description = descMatch ? descMatch[1].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') : '';
  const pubDateStr = dateMatch ? new Date(dateMatch[1]).toUTCString() : new Date('2026-11-20').toUTCString();
  const link = `https://sshdesktop.com/blog/${file}`;

  items.push({
    title,
    description,
    link,
    pubDate: pubDateStr,
    timestamp: dateMatch ? new Date(dateMatch[1]).getTime() : 0
  });
}

// Sort by newest
items.sort((a, b) => b.timestamp - a.timestamp);

const rssHeader = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>SSH Desktop Blog – Linux Server Tutorials &amp; DevOps Guides</title>
    <link>https://sshdesktop.com/blog/</link>
    <description>In-depth technical guides, SSH hardening tutorials, Linux administration benchmarks, and container management workflows.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="https://sshdesktop.com/feed.xml" rel="self" type="application/rss+xml" />
`;

let rssItems = '';
for (const item of items) {
  rssItems += `    <item>
      <title>${item.title}</title>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.link}</guid>
      <description>${item.description}</description>
      <pubDate>${item.pubDate}</pubDate>
    </item>\n`;
}

const rssFooter = `  </channel>
</rss>\n`;

const fullRss = rssHeader + rssItems + rssFooter;

fs.writeFileSync(path.join(ROOT_DIR, 'feed.xml'), fullRss, 'utf8');
fs.writeFileSync(path.join(blogDir, 'feed.xml'), fullRss, 'utf8');

console.log(`✅ Generated RSS feed with ${items.length} articles at feed.xml and blog/feed.xml!`);
