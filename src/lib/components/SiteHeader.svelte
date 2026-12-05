<script lang="ts">
	import { resolve } from '$app/paths';
	import { useI18n } from '#lib/i18n/index.ts';
	import { GITHUB } from '#lib/links.ts';
	import { Menu, X } from '@lucide/svelte';
	import Button from './Button.svelte';
	import GitHubIcon from './GitHubIcon.svelte';
	import LanguageMenu from './LanguageMenu.svelte';
	import Logo from './Logo.svelte';

	const i18n = useI18n();
	let n = $derived(i18n.t.nav);
	let open = $state(false);
	// anchors point to the home page so they also work from subpages (privacy policy)
	let home = $derived(resolve('/[lang]', { lang: i18n.locale }));

	let links = $derived([
		{ href: `${home}#features`, label: n.features },
		{ href: `${home}#apps`, label: n.apps },
		{ href: `${home}#download`, label: n.download },
		{ href: `${home}#server`, label: n.server }
	]);
</script>

<header>
	<div class="wrap bar">
		<a class="home" href={home} aria-label="Kinovna"><Logo size={30} /></a>

		<nav class:open aria-label={n.menu}>
			{#each links as link (link.href)}
				<a href={link.href} onclick={() => (open = false)}>{link.label}</a>
			{/each}
		</nav>

		<div class="tools">
			<a class="github" href={GITHUB} target="_blank" rel="noopener" aria-label={n.github} title={n.github}>
				<GitHubIcon />
			</a>
			<LanguageMenu />
			<span class="cta"><Button href="{home}#download" size="sm">{n.download}</Button></span>
			<button
				class="toggle"
				type="button"
				aria-expanded={open}
				aria-label={open ? n.close : n.menu}
				onclick={() => (open = !open)}
			>
				{#if open}<X size={20} />{:else}<Menu size={20} />{/if}
			</button>
		</div>
	</div>
</header>

<style>
	header {
		position: sticky;
		top: 0;
		z-index: 50;
		background: rgb(7 7 11 / 0.94);
		border-bottom: 1px solid var(--border);
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 32px;
		height: 68px;
	}
	.home {
		display: flex;
		flex: none;
	}
	nav {
		display: flex;
		gap: 28px;
		flex: 1;
	}
	nav a {
		color: var(--text-2);
		font-size: 14.5px;
		font-weight: 500;
	}
	nav a:hover {
		color: var(--text);
	}
	.tools {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-left: auto;
	}
	.github {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		border-radius: var(--radius);
		color: var(--text-2);
	}
	.github:hover {
		color: var(--text);
		background: var(--tile);
	}
	.toggle {
		display: none;
		place-items: center;
		width: 40px;
		height: 40px;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: transparent;
		color: var(--text);
		cursor: pointer;
	}
	@media (max-width: 860px) {
		.toggle {
			display: grid;
		}
		.cta,
		.github {
			display: none;
		}
		nav {
			display: none;
			position: absolute;
			top: 68px;
			left: 0;
			right: 0;
			flex-direction: column;
			gap: 0;
			padding: 8px var(--gutter) 16px;
			background: var(--bg);
			border-bottom: 1px solid var(--border);
		}
		nav.open {
			display: flex;
		}
		nav a {
			padding: 14px 0;
			font-size: 16px;
			border-bottom: 1px solid var(--border);
		}
		nav a:last-child {
			border-bottom: 0;
		}
	}
</style>
