<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { isLocale, LOCALE_NAMES, LOCALES, type Locale } from '#lib/i18n/index.ts';
	import { onMount } from 'svelte';

	function preferred(): Locale {
		const saved = localStorage.getItem('kinovna-lang');
		if (saved && isLocale(saved)) return saved;
		for (const tag of navigator.languages) {
			const code = tag.slice(0, 2).toLowerCase();
			if (isLocale(code)) return code;
		}
		return 'en';
	}

	onMount(() => {
		goto(resolve('/[lang]', { lang: preferred() }), { replaceState: true });
	});
</script>

<svelte:head>
	<title>Kinovna</title>
	<noscript><meta http-equiv="refresh" content="0; url=./en/" /></noscript>
	{#each LOCALES as locale (locale)}
		<link rel="alternate" hreflang={locale} href="./{locale}/" />
	{/each}
</svelte:head>

<nav class="langs">
	{#each LOCALES as locale (locale)}
		<a href={resolve('/[lang]', { lang: locale })} hreflang={locale}>{LOCALE_NAMES[locale]}</a>
	{/each}
</nav>

<style>
	.langs {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 20px;
		padding: 40vh 20px 0;
	}
</style>
