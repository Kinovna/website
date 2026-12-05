<script lang="ts">
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { formatDate, useI18n } from '#lib/i18n/index.ts';

	/** Bump together with any change of the policy texts. */
	const UPDATED = '2026-12-05';

	const i18n = useI18n();
	let p = $derived(i18n.t.privacy);
</script>

<svelte:head>
	<title>{p.title} — Kinovna</title>
</svelte:head>

<SiteHeader />

<main class="wrap">
	<article>
		<header>
			<h1>{p.title}</h1>
			<p class="updated">{p.updated}: <time datetime={UPDATED}>{formatDate(UPDATED, i18n.locale)}</time></p>
			<p class="intro">{p.intro}</p>
		</header>

		{#each p.sections as section (section.title)}
			<section>
				<h2>{section.title}</h2>
				{#each section.body as paragraph (paragraph)}
					<p>{paragraph}</p>
				{/each}
			</section>
		{/each}
	</article>
</main>

<SiteFooter />

<style>
	main {
		padding-top: clamp(48px, 8vw, 96px);
		padding-bottom: clamp(64px, 10vw, 120px);
	}
	article {
		max-width: 760px;
	}
	h1 {
		font-size: clamp(32px, 4vw, 48px);
		line-height: 1.1;
		font-weight: 700;
		letter-spacing: -0.03em;
	}
	.updated {
		margin-top: 12px;
		color: var(--text-3);
		font-size: 14px;
	}
	.intro {
		margin-top: 24px;
		font-size: 18px;
		color: var(--text);
	}
	section {
		margin-top: 40px;
		padding-top: 32px;
		border-top: 1px solid var(--border);
	}
	h2 {
		font-size: 21px;
		font-weight: 650;
		letter-spacing: -0.01em;
	}
	section p {
		margin-top: 12px;
		color: var(--text-2);
		font-size: 16px;
		line-height: 1.65;
	}
</style>
