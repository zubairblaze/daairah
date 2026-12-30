// Every internal link goes through u(), so the site works at a domain root or in a folder
// (it is set by `base` in astro.config.mjs, e.g. /daairah for daairah.agency/daairah/).
const B = import.meta.env.BASE_URL.replace(/\/+$/, '');
export const u = (path: string) => B + path;
