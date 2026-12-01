import { getContext, setContext } from 'svelte';
import cs from './cs';
import de from './de';
import en, { type Dictionary } from './en';
import hu from './hu';
import sk from './sk';

export type { Dictionary };

export const LOCALES = ['en', 'cs', 'sk', 'de', 'hu'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_NAMES: Record<Locale, string> = {
	en: 'English',
	cs: 'Čeština',
	sk: 'Slovenčina',
	de: 'Deutsch',
	hu: 'Magyar'
};

const DICTIONARIES: Record<Locale, Dictionary> = { en, cs, sk, de, hu };

export function isLocale(value: string): value is Locale {
	return (LOCALES as readonly string[]).includes(value);
}

export function dictionary(locale: Locale): Dictionary {
	return DICTIONARIES[locale];
}

/** Replaces `{name}` placeholders. */
export function fmt(text: string, params: Record<string, string | number>): string {
	return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in params ? String(params[key]) : match));
}

export function formatDate(iso: string, locale: Locale): string {
	return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
}

export function formatSize(bytes: number, locale: Locale): string {
	const giga = bytes >= 1e9;
	const value = bytes / (giga ? 1e9 : 1e6);
	return new Intl.NumberFormat(locale, {
		style: 'unit',
		unit: giga ? 'gigabyte' : 'megabyte',
		maximumFractionDigits: value < 10 ? 1 : 0
	}).format(value);
}

export function formatPercent(value: number, locale: Locale): string {
	return new Intl.NumberFormat(locale, { style: 'percent' }).format(value);
}

const KEY = Symbol('i18n');

export interface I18n {
	readonly locale: Locale;
	readonly t: Dictionary;
}

export function setI18n(value: I18n) {
	setContext(KEY, value);
}

export function useI18n(): I18n {
	return getContext<I18n>(KEY);
}

export function formatDuration(minutes: number, locale: Locale): string {
	const unit = (value: number, unit: 'hour' | 'minute') =>
		new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'short' }).format(value);
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	return h ? `${unit(h, 'hour')} ${unit(m, 'minute')}` : unit(m, 'minute');
}
