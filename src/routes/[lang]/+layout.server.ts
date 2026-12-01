import { isLocale } from '#lib/i18n/index.ts';
import { latestRelease } from '#lib/server/release.ts';
import { error } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';


export const load: LayoutServerLoad = async ({ params, fetch }) => {
	if (!isLocale(params.lang)) error(404);
	return {
		locale: params.lang,
		release: await latestRelease(fetch),
		site: (process.env.SITE_URL ?? '').replace(/\/$/, '')
	};
};
