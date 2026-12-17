// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Old WordPress URLs. Astro writes a redirect page for each; the host should
// also serve these as real 301s (see README "Redirects").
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

export default defineConfig({
  site: 'https://daairah.com',
  trailingSlash: 'ignore',
  redirects,
  integrations: [sitemap()],
  image: { responsiveStyles: false },
});
