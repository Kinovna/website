<script lang="ts">
	import { resolve } from '$app/paths';
	import { LOCALE_NAMES, LOCALES, useI18n, type Locale } from '#lib/i18n/index.ts';
	import { Check, ChevronDown, Languages } from '@lucide/svelte';

	const i18n = useI18n();
	let open = $state(false);

	function remember(locale: Locale) {
		localStorage.setItem('kinovna-lang', locale);
	}

	function dismissable(node: HTMLElement) {
		const onClick = (event: MouseEvent) => {
			if (!node.contains(event.target as Node)) open = false;
		};
		const onKeydown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') open = false;
		};
		window.addEventListener('click', onClick);
		window.addEventListener('keydown', onKeydown);
		return () => {
			window.removeEventListener('click', onClick);
			window.removeEventListener('keydown', onKeydown);
		};
	}
</script>

<div class="menu" {@attach dismissable}>
	<button
		type="button"
		aria-expanded={open}
		aria-haspopup="true"
		aria-label={i18n.t.nav.language}
		onclick={() => (open = !open)}
	>
		<Languages size={16} />
		<span>{i18n.locale.toUpperCase()}</span>
		<ChevronDown size={14} />
	</button>
	{#if open}
		<ul>
			{#each LOCALES as locale (locale)}
				<li>
					<a
						href={resolve('/[lang]', { lang: locale })}
						hreflang={locale}
						lang={locale}
						aria-current={locale === i18n.locale ? 'page' : undefined}
						onclick={() => remember(locale)}
					>
						{LOCALE_NAMES[locale]}
						{#if locale === i18n.locale}<Check size={14} />{/if}
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
	.menu {
		position: relative;
	}
	button {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		height: 36px;
		padding: 0 10px;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: transparent;
		color: var(--text-2);
		font: inherit;
		font-size: 13px;
		font-weight: 500;
		cursor: pointer;
	}
	button:hover,
	button[aria-expanded='true'] {
		color: var(--text);
		border-color: var(--text-3);
	}
	ul {
		position: absolute;
		top: calc(100% + 8px);
		right: 0;
		z-index: 60;
		min-width: 180px;
		margin: 0;
		padding: 6px;
		list-style: none;
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		background: var(--card);
		box-shadow: 0 12px 32px rgb(0 0 0 / 0.5);
	}
	a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 8px 10px;
		border-radius: var(--radius-sm);
		color: var(--text-2);
		font-size: 14px;
	}
	a:hover {
		background: var(--tile);
		color: var(--text);
	}
	a[aria-current='page'] {
		color: var(--amber);
	}
</style>
