const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

// All root HTML files (excluding index.html, 404.html, and redirect stubs)
const rootHtmlFiles = fs.readdirSync(ROOT_DIR)
  .filter(f => f.endsWith('.html') && f !== 'index.html' && f !== '404.html');

// All alternative HTML files
const altFiles = fs.readdirSync(path.join(ROOT_DIR, 'alternatives'))
  .filter(f => f.endsWith('.html') && f !== 'index.html');

console.log('Root HTML files:', rootHtmlFiles.length);
console.log('Alternative HTML files:', altFiles.length);

const rules = [];

// 0. API Rewrite Rules
rules.push('# API Rewrite Rules');
rules.push('/api/version                    /api/version.json               200');

// 1. Core directory redirects
rules.push('\n# Core Portal & Legacy Redirects');
rules.push('/docs.html                      /docs/                          301');
rules.push('/docs                           /docs/                          301');
rules.push('/blog                           /blog/                          301');
rules.push('/alternatives                   /alternatives/                  301');
rules.push('/alternatives.html              /alternatives/                  301');
rules.push('/tutorial.html                  /tutorials.html                 301');
rules.push('/tutorial                       /tutorials.html                 301');
rules.push('/tutorials                      /tutorials.html                 301');
rules.push('/linux-disk-space-manager.html  /docs/disk-smart-manager.html   301');
rules.push('/linux-disk-space-manager       /docs/disk-smart-manager.html   301');

// 2. Specific doc redirects
rules.push('\n# Documentation Deep-link 301 Redirects');
rules.push('/docs/tutorial.html             /docs/tutorials.html            301');
rules.push('/docs/tutorial                  /docs/tutorials.html            301');
rules.push('/docs/webhook-server.html       /docs/multi-server-snippets.html 301');
rules.push('/docs/webhook-server            /docs/multi-server-snippets.html 301');
rules.push('/docs/docker-manager.html       /docs/docker-management.html    301');
rules.push('/docs/docker-manager            /docs/docker-management.html    301');
rules.push('/docs/database-hub.html         /docs/database-studio.html      301');
rules.push('/docs/database-hub              /docs/database-studio.html      301');
rules.push('/docs/linux-disk-manager.html   /docs/disk-smart-manager.html   301');
rules.push('/docs/linux-disk-manager        /docs/disk-smart-manager.html   301');
rules.push('/docs/firewall-manager.html     /docs/firewall-ufw.html         301');
rules.push('/docs/firewall-manager          /docs/firewall-ufw.html         301');
rules.push('/docs/ssh-tunnel-manager.html   /docs/ssh-tunneling.html        301');
rules.push('/docs/ssh-tunnel-manager        /docs/ssh-tunneling.html        301');
rules.push('/docs/cron-manager.html         /docs/crontab-scheduler.html    301');
rules.push('/docs/cron-manager              /docs/crontab-scheduler.html    301');

// 3. Alternative comparisons: Root .html and Root extensionless -> /alternatives/{file}
rules.push('\n# Alternative Comparison URL 301 Redirects (Both .html and extensionless)');
for (const file of altFiles) {
  const baseName = file.replace(/\.html$/, '');
  const pad1 = ' '.repeat(Math.max(2, 36 - file.length - 1));
  const pad2 = ' '.repeat(Math.max(2, 36 - baseName.length - 1));
  const pad3 = ' '.repeat(Math.max(2, 36 - (`/alternatives/${baseName}`).length));
  
  rules.push(`/${file}${pad1}/alternatives/${file} 301`);
  rules.push(`/${baseName}${pad2}/alternatives/${file} 301`);
  rules.push(`/alternatives/${baseName}${pad3}/alternatives/${file} 301`);
}

// 4. Root HTML pages: Extensionless -> .html
rules.push('\n# Root Canonical Extensionless URL 301 Redirects');
for (const file of rootHtmlFiles) {
  // If it's already an alternative or special redirect, skip
  if (file === 'alternatives.html' || file === 'docs.html' || file === 'tutorial.html' || file === 'tutorials.html' || file === 'linux-disk-space-manager.html') continue;
  const baseName = file.replace(/\.html$/, '');
  const pad = ' '.repeat(Math.max(2, 36 - baseName.length - 1));
  rules.push(`/${baseName}${pad}/${file} 301`);
}

const content = `# Production HTTP 301 Redirect Rules for SSH Desktop (Cloudflare Pages / Netlify)\n\n` + rules.join('\n') + '\n';
fs.writeFileSync(path.join(ROOT_DIR, '_redirects'), content, 'utf8');

console.log(`Successfully generated _redirects with ${rules.length} rules!`);
