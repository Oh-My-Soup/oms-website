import { sveltekit } from '@sveltejs/kit/vite';
import sirv from 'sirv';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit(),
		{
			name: 'pagefind-preview',
			configurePreviewServer: server => {
				server.middlewares.use('/pagefind', sirv('build/pagefind'));
			},
		},
	],
});
