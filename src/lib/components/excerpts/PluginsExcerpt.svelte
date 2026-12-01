<script lang="ts">
	import { fmt, useI18n } from '#lib/i18n/index.ts';
	import { Check } from '@lucide/svelte';
	import Panel from '../Panel.svelte';

	const i18n = useI18n();
	let t = $derived(i18n.t);

	let plugins = $derived([
		{ name: 'Trakt', version: '1.2.1', category: t.excerpt.catWatch, perms: ['library.read', 'lists', 'network'], update: '' },
		{ name: 'ČSFD', version: '1.1.1', category: t.excerpt.catMetadata, perms: ['library.write', 'network'], update: '1.2.0' },
		{ name: 'Jellyfin', version: '1.2.5', category: t.excerpt.catImport, perms: ['library.import', 'users.read'], update: '' },
		{ name: 'File manager', version: '1.13.0', category: t.excerpt.catFiles, perms: ['files.read', 'files.write'], update: '' }
	]);
</script>

<Panel title={t.excerpt.pluginsTitle}>
	<ul>
		{#each plugins as p (p.name)}
			<li>
				<span class="icon" aria-hidden="true">{p.name[0]}</span>
				<div class="body">
					<span class="name">{p.name} <code>{p.version}</code></span>
					<span class="category">{p.category}</span>
					<span class="perms">{#each p.perms as perm (perm)}<code>{perm}</code>{/each}</span>
				</div>
				{#if p.update}
					<span class="update">{fmt(t.excerpt.update, { version: p.update })}</span>
				{:else}
					<span class="installed"><Check size={13} strokeWidth={2.5} />{t.excerpt.installed}</span>
				{/if}
			</li>
		{/each}
	</ul>
</Panel>

<style>
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		display: grid;
		grid-template-columns: 36px minmax(0, 1fr) auto;
		align-items: center;
		gap: 12px;
		padding: 12px 0;
		border-bottom: 1px solid var(--border);
	}
	li:first-child {
		padding-top: 0;
	}
	li:last-child {
		padding-bottom: 0;
		border-bottom: 0;
	}
	.icon {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		border-radius: var(--radius);
		background: var(--tile);
		color: var(--text-2);
		font-weight: 700;
	}
	.body {
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-width: 0;
	}
	.name {
		font-weight: 600;
		font-size: 14px;
	}
	.name code {
		margin-left: 4px;
		color: var(--text-3);
		font-size: 11px;
		font-weight: 400;
	}
	.category {
		color: var(--text-2);
		font-size: 12px;
	}
	.perms {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		margin-top: 4px;
	}
	.perms code {
		padding: 1px 6px;
		border-radius: var(--radius-xs);
		background: var(--tile);
		color: var(--text-2);
		font-size: 10.5px;
	}
	.installed {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		color: var(--text-2);
		font-size: 12px;
		white-space: nowrap;
	}
	.update {
		padding: 6px 10px;
		border: 1px solid rgb(245 184 61 / 0.5);
		border-radius: var(--radius);
		color: var(--amber);
		font-size: 12px;
		font-weight: 600;
		white-space: nowrap;
	}
	@media (max-width: 460px) {
		li {
			grid-template-columns: 36px minmax(0, 1fr);
		}
		.update,
		.installed {
			grid-column: 2;
			justify-self: start;
		}
	}
</style>
