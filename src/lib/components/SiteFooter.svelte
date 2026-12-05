<script lang="ts">
	import { resolve } from '$app/paths';
	import { LOCALE_NAMES, LOCALES, useI18n } from '#lib/i18n/index.ts';
	import { CLIENTS_REPO, GITHUB, PLUGINS_REPO, SDK_REPO, SERVER_REPO } from '#lib/links.ts';
	import { RELEASES_URL } from '#lib/release.ts';
	import Logo from './Logo.svelte';

	const i18n = useI18n();
	let f = $derived(i18n.t.footer);

	let home = $derived(resolve('/[lang]', { lang: i18n.locale }));

	let links = $derived([
		{ href: `${home}#download`, label: i18n.t.nav.download, external: false },
		{ href: SERVER_REPO, label: f.serverCode, external: true },
		{ href: CLIENTS_REPO, label: f.appsCode, external: true },
		{ href: RELEASES_URL, label: f.releases, external: true },
		{ href: PLUGINS_REPO, label: f.plugins, external: true },
		{ href: SDK_REPO, label: f.sdk, external: true },
		{ href: GITHUB, label: f.github, external: true },
		{ href: resolve('/[lang]/privacy', { lang: i18n.locale }), label: f.privacy, external: false }
	]);
</script>

<footer>
	<div class="wrap top">
		<div class="brand">
			<Logo size={30} />
			<p>{f.tagline}</p>
		</div>
		<nav aria-label={f.project}>
			<h2>{f.project}</h2>
			<ul>
				{#each links as link (link.href)}
					<li>
						<a href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noopener' : undefined}>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<nav aria-label={f.languages}>
			<h2>{f.languages}</h2>
			<ul>
				{#each LOCALES as locale (locale)}
					<li>
						<a
							href={resolve('/[lang]', { lang: locale })}
							hreflang={locale}
							lang={locale}
							aria-current={locale === i18n.locale ? 'page' : undefined}>{LOCALE_NAMES[locale]}</a
						>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
	<div class="wrap">
		<div class="bottom">
			<span>{f.posters}</span>
			<span>© 2026 Kinovna</span>
		</div>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--border);
		background: var(--surface);
	}
	.top {
		display: grid;
		grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr);
		gap: 40px;
		padding-top: 56px;
		padding-bottom: 44px;
	}
	.brand p {
		margin-top: 14px;
		max-width: 34ch;
		color: var(--text-2);
		font-size: 14.5px;
	}
	h2 {
		margin-bottom: 14px;
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0;
		color: var(--text);
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	a {
		color: var(--text-2);
		font-size: 14.5px;
	}
	a:hover {
		color: var(--text);
	}
	a[aria-current='page'] {
		color: var(--amber);
	}
	.bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 8px 24px;
		padding-top: 20px;
		padding-bottom: 28px;
		border-top: 1px solid var(--border);
		color: var(--text-3);
		font-size: 13px;
	}
	@media (max-width: 760px) {
		.top {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		}
		.brand {
			grid-column: 1 / -1;
		}
	}
</style>
