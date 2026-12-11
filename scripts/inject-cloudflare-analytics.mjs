import { readFileSync, writeFileSync } from 'node:fs';

const token = process.env.CF_BEACON_TOKEN;
if (!token) {
  console.error('CF_BEACON_TOKEN is required');
  process.exit(1);
}

const file = 'dist/index.html';
const html = readFileSync(file, 'utf8');

if (html.includes('static.cloudflareinsights.com')) {
  console.log('Cloudflare Web Analytics already present in dist/index.html, skipping');
  process.exit(0);
}

if (!html.includes('</head>')) {
  console.error('No </head> found in dist/index.html');
  process.exit(1);
}

const snippet = `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token })}'></script>`;

writeFileSync(file, html.replace('</head>', `  ${snippet}\n  </head>`));
console.log('Injected Cloudflare Web Analytics into dist/index.html');
