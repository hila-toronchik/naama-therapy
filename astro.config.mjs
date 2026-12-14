// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

/** @type {URL | undefined} */
let buildDirectory;
const sitemapIndexability = {
	name: 'sitemap-indexability',
	hooks: {
		'astro:build:done': ({ dir }) => { buildDirectory = dir; },
	},
};

function isIndexable(page) {
	if (!buildDirectory) return false;
	const path = new URL(page).pathname.replace(/^\/+|\/+$/g, '');
	try {
		const html = readFileSync(new URL(`${path ? path + '/' : ''}index.html`, buildDirectory), 'utf8');
		return !/<meta\b[^>]*\bname=["'](?:robots|googlebot)["'][^>]*\bcontent=["'][^"']*\bnoindex\b/i.test(html);
	} catch {
		return false;
	}
}

const legacyRedirects = [
	'/therapy-from-age-16/',
	'/workshops/yotzrot-kesher/',
	'/workshops/return-to-myself/',
];

// https://astro.build/config
export default defineConfig({
	site: 'https://naamatiran.com',
	integrations: [
		tailwind(),
		sitemapIndexability,
		sitemap({
			filter: (page) =>
				isIndexable(page) &&
				!legacyRedirects.some((path) => page.endsWith(path)),
			i18n: {
				defaultLocale: 'he',
				locales: {
					he: 'he-IL',
				},
			},
		}),
	],
	vite: {
		server: {
			hmr: true,
			watch: {
				usePolling: true,
				interval: 100,
			},
		},
	},
});
