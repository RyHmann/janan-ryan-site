// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
	site: 'https://jananandryan.info',
	base: '/',
	redirects: {
		'/wellington-guide': { destination: '/travel', status: 301 },
	},
	adapter: vercel(),
	integrations: [mdx(), react()],
});
