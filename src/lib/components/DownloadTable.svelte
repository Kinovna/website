<script lang="ts">
	import { fmt, formatDate, formatSize, useI18n } from '#lib/i18n/index.ts';
	import { anchor, downloads } from '#lib/platforms.ts';
	import { RELEASES_URL, version, type Release } from '#lib/release.ts';
	import { Download, ExternalLink } from '@lucide/svelte';
	import Button from './Button.svelte';
	import CopyCommand from './CopyCommand.svelte';

	let { release }: { release: Release } = $props();

	const i18n = useI18n();
	let d = $derived(i18n.t.download);
	let rows = $derived(downloads(release));
</script>

<div class="release">
	<span>
		{fmt(d.lead, { version: version(release), date: formatDate(release.published, i18n.locale) })}
	</span>
	<span class="links">
		<a href={release.url} target="_blank" rel="noopener">{d.notes}<ExternalLink size={13} /></a>
		<a href={RELEASES_URL} target="_blank" rel="noopener">{d.all}<ExternalLink size={13} /></a>
	</span>
</div>

<div class="table" role="table" aria-label={d.title}>
	<div class="row head" role="row">
		<span role="columnheader">{d.platform}</span>
		<span role="columnheader">{d.file}</span>
		<span role="columnheader" class="size">{d.size}</span>
		<span role="columnheader"><span class="sr-only">{d.get}</span></span>
	</div>
	{#each rows as row (row.id)}
		<div class="row" id={anchor(row.id)} role="row">
			<div class="platform" role="cell">
				<span class="name">{d.names[row.id]}</span>
				<span class="hint">{d.hints[row.id]}</span>
				{#if row.command}<CopyCommand command={row.command} />{/if}
			</div>
			<span class="file" role="cell"><code>{row.asset.name}</code></span>
			<span class="size" role="cell">{formatSize(row.asset.size, i18n.locale)}</span>
			<span class="action" role="cell">
				<Button href={row.asset.url} variant="secondary" size="sm"><Download size={14} />{d.get}</Button>
			</span>
		</div>
	{/each}
</div>

<style>
	.release {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px 24px;
		margin-bottom: 18px;
		color: var(--text-2);
		font-size: 15px;
	}
	.links {
		display: flex;
		gap: 20px;
	}
	.links a {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		font-size: 14px;
		font-weight: 500;
	}
	.table {
		border: 1px solid var(--border);
		border-radius: var(--radius-xl);
		background: var(--card);
		overflow: hidden;
	}
	.row {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) 90px 150px;
		align-items: center;
		gap: 24px;
		padding: 18px 22px;
		border-top: 1px solid var(--border);
		scroll-margin-top: 96px;
		transition: background-color 0.4s ease;
	}
	.row.head {
		border-top: 0;
		padding-top: 12px;
		padding-bottom: 12px;
		background: var(--surface);
		color: var(--text-3);
		font-size: 12.5px;
		font-weight: 600;
	}
	.row:target {
		background: var(--amber-bg);
		box-shadow: inset 3px 0 0 var(--amber);
	}
	.platform {
		display: flex;
		flex-direction: column;
		gap: 3px;
		min-width: 0;
	}
	.name {
		font-weight: 600;
		font-size: 15px;
	}
	.hint {
		color: var(--text-2);
		font-size: 13.5px;
		line-height: 1.45;
	}
	.file {
		color: var(--text-2);
		font-size: 12.5px;
		overflow-wrap: anywhere;
	}
	.size {
		color: var(--text-2);
		font-size: 13.5px;
		text-align: right;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}
	.action {
		display: flex;
		justify-content: flex-end;
	}
	@media (max-width: 860px) {
		.row.head {
			display: none;
		}
		.row {
			grid-template-columns: minmax(0, 1fr) auto;
			gap: 8px 16px;
		}
		.platform {
			grid-column: 1 / -1;
		}
		.size {
			text-align: left;
		}
		.file {
			grid-column: 1 / -1;
		}
		.action {
			grid-column: 2;
			grid-row: 3;
		}
	}
</style>
