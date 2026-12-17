// @ts-check
import { defineConfig } from 'astro/config';

// Static output is Astro's default, which is what GitHub Pages can host.
// A custom domain is served from the domain root, so `base` stays unset.
// When the domain is chosen, set `site` and add that hostname as the only
// line in public/CNAME:
//   site: 'https://example.com',
export default defineConfig({
	i18n: {
		locales: ['ru', 'en'],
		defaultLocale: 'ru',
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: true,
		},
	},
});
