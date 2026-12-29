import {writeFileSync} from 'node:fs';
const release = process.env.MI_RELEASE_BUILD === '1';
writeFileSync('dist/robots.txt', release ? 'User-agent: *\nAllow: /\n\nSitemap: https://murtazainsights.com/sitemap-index.xml\n' : 'User-agent: *\nDisallow: /\n');
