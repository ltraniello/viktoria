// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages project URL: https://ltraniello.github.io/viktoria/
  // `site` is used for the absolute URLs of the canonical and hreflang tags.
  // `base` must match the repository name. When moving to a custom domain,
  // set `site` to it, remove `base` and add a public/CNAME file.
  site: 'https://ltraniello.github.io',
  base: '/viktoria',
  i18n: {
    locales: ['fr', 'en', 'ru'],
    defaultLocale: 'fr',
    routing: {
      // French lives at "/", English at "/en/", Russian at "/ru/".
      prefixDefaultLocale: false,
    },
  },
});
