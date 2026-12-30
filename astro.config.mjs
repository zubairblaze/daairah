// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, writeFileSync } from 'node:fs';

// Where the site is served. Default: https://daairah.agency/daairah/
// To build for a domain root instead: SITE_URL=https://daairah.com SITE_BASE=/ npm run build
const SITE = process.env.SITE_URL ?? 'https://daairah.agency';
const BASE = (process.env.SITE_BASE ?? '/daairah').replace(/\/+$/, '') || '/';
const prefix = BASE === '/' ? '' : BASE;

// Old WordPress URLs on daairah.com. Only used when the site sits at a domain root.
export const redirects = {
  '/profolio': '/work/',
  '/case-studies': '/work/',
  '/category/case-studies': '/work/',
  '/zephyr': '/work/zephyr/',
  '/corio': '/work/corio/',
  '/gun-smoke': '/work/gun-smoke/',
  '/profile': '/about/',
  '/company-profile': '/about/',
  '/daairah-info-form': '/contact/',
};
const atRoot = BASE === '/';

/** Writes .htaccess, robots.txt and (at a root) _redirects for the chosen base.
 * @type {import('astro').AstroIntegration} */
const hostFiles = {
  name: 'host-files',
  hooks: {
    'astro:build:done': ({ dir }) => {
      /** @param {string} f @param {string} s */
      const out = (f, s) => writeFileSync(new URL(f, dir), s);
      const wpRules = atRoot
        ? Object.entries(redirects).map(([from, to]) => `RewriteRule ^${from.slice(1).replace(/[.]/g, '\\.')}/?$ ${to} [L,R=301,NC]`).join('\n')
        : '# (old WordPress redirects are only added when the site is built for a domain root)';
      out('.htaccess', readFileSync('deploy/htaccess', 'utf8').replaceAll('{{BASE}}', prefix).replace('{{WP_REDIRECTS}}', wpRules));
      out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}${prefix}/sitemap-index.xml\n`);
      if (atRoot) out('_redirects', Object.entries(redirects).flatMap(([f, t]) => [`${f}  ${t}  301`, `${f}/  ${t}  301`]).join('\n') + '\n');
    },
  },
};

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  redirects: atRoot ? redirects : {},
  integrations: [sitemap(), hostFiles],
  image: { responsiveStyles: false },
});
