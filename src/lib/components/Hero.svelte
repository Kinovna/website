<script lang="ts">
	import { fmt, formatDate, useI18n } from '#lib/i18n/index.ts';
	import { SERVER_REPO } from '#lib/links.ts';
	import { version, type Release } from '#lib/release.ts';
	import { ArrowDown } from '@lucide/svelte';
	import AppFrame from './AppFrame.svelte';
	import Button from './Button.svelte';
	import LibraryShot from './LibraryShot.svelte';

	let { release }: { release: Release } = $props();

	const i18n = useI18n();
	let h = $derived(i18n.t.hero);
</script>

<section class="hero">
	<div class="wrap copy">
		<h1>{h.title}</h1>
		<p class="lede">{h.lede}</p>
		<div class="actions">
			<Button href="#download" size="lg"><ArrowDown size={17} />{h.cta}</Button>
			<a class="secondary" href="#server">{h.secondary}</a>
		</div>
		<p class="meta">
			<span class="dot" aria-hidden="true"></span>
			<span>{fmt(h.version, { version: version(release) })}</span>
			<span aria-hidden="true">·</span>
			<span>{fmt(h.released, { date: formatDate(release.published, i18n.locale) })}</span>
			<span aria-hidden="true">·</span>
			<a href={release.url} target="_blank" rel="noopener">{h.notes}</a>
			<span aria-hidden="true">·</span>
			<a href={SERVER_REPO} target="_blank" rel="noopener">{h.openSource}</a>
		</p>
	</div>

	<div class="wrap shot">
		<AppFrame address={i18n.t.shot.address} label={h.shotLabel}>
			<LibraryShot />
		</AppFrame>
	</div>
</section>

<style>
	.hero {
		padding-top: clamp(56px, 9vw, 112px);
		overflow: hidden;
	}
	.copy {
		max-width: var(--max);
	}
	h1 {
		max-width: 15ch;
		font-size: clamp(40px, 6.4vw, 76px);
		line-height: 1.02;
		font-weight: 700;
		letter-spacing: -0.04em;
	}
	.lede {
		max-width: 60ch;
		margin-top: 24px;
		color: var(--text-2);
		font-size: clamp(17px, 1.5vw, 19px);
		line-height: 1.6;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 14px 28px;
		margin-top: 36px;
	}
	.secondary {
		color: var(--text);
		font-weight: 500;
		font-size: 15px;
		text-decoration: underline;
		text-decoration-color: var(--text-3);
		text-underline-offset: 5px;
	}
	.secondary:hover {
		color: var(--amber);
		text-decoration-color: var(--amber);
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 10px;
		margin-top: 28px;
		color: var(--text-2);
		font-size: 13.5px;
	}
	.dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--amber);
	}
	.shot {
		margin-top: clamp(48px, 7vw, 80px);
		margin-bottom: -1px;
		animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.1s both;
	}
	.shot :global(.frame) {
		border-bottom-left-radius: 0;
		border-bottom-right-radius: 0;
		border-bottom: 0;
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(24px);
		}
	}
</style>
