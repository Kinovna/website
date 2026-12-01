import type { Handle } from '@sveltejs/kit/hooks';
import { isLocale } from '#lib/i18n/index.ts';

export const handle: Handle = ({ event, resolve }) => {
	const lang = event.params.lang;
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang && isLocale(lang) ? lang : 'en')
	});
};
