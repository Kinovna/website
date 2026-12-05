<script lang="ts">
	import { page } from '$app/state';
	import { dictionary, LOCALES, setI18n } from '#lib/i18n/index.ts';

	let { data, children } = $props();

	setI18n({
		get locale() {
			return data.locale;
		},
		get t() {
			return dictionary(data.locale);
		}
	});

	let t = $derived(dictionary(data.locale));
	let site = $derived(data.site);
	// subpage after /[lang]/ ('' for home, 'privacy/' …), used for canonical and hreflang links
	let subpath = $derived(page.route.id?.replace(/^\/\[lang\]\/?/, '').replace(/(.)$/, '$1/') ?? '');
	let isHome = $derived(subpath === '');
</script>

<svelte:head>
	{#if isHome}<title>{t.meta.title}</title>{/if}
	<meta name="description" content={t.meta.description} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Kinovna" />
	<meta property="og:title" content={t.meta.title} />
	<meta property="og:description" content={t.meta.description} />
	<meta property="og:locale" content={data.locale} />
	<meta name="twitter:card" content="summary_large_image" />
	{#if site}
		<link rel="canonical" href="{site}/{data.locale}/{subpath}" />
		<meta property="og:image" content="{site}/og.png" />
		{#each LOCALES as lang (lang)}
			<link rel="alternate" hreflang={lang} href="{site}/{lang}/{subpath}" />
		{/each}
		<link rel="alternate" hreflang="x-default" href="{site}/" />
	{/if}
</svelte:head>

{@render children()}
