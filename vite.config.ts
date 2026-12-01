import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: { runes: true },
			adapter: adapter({ strict: true }),
			paths: { base: (process.env.BASE_PATH ?? '') as '' | `/${string}` },
			prerender: { handleHttpError: 'fail', handleMissingId: 'fail' }
		})
	]
});
