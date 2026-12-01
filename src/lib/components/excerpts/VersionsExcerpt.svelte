<script lang="ts">
	import { formatDuration, formatSize, useI18n } from '#lib/i18n/index.ts';
	import { film } from '#lib/library.ts';
	import { Play } from '@lucide/svelte';
	import Panel from '../Panel.svelte';
	import Poster from '../Poster.svelte';
	import TechBadge from '../TechBadge.svelte';

	const i18n = useI18n();
	let t = $derived(i18n.t);
	const charade = film('charade');

	const VERSIONS = [
		{ badges: ['4K', 'HDR10'], tracks: 'HEVC · DTS-HD MA 2.0', langs: 'EN · CZ, EN', root: 'MEDIA3', size: 58_240_000_000, isDefault: true },
		{ badges: ['1080p'], tracks: 'AVC · AC3 2.0', langs: 'EN, CZ · CZ', root: 'MEDIA0', size: 9_710_000_000 },
		{ badges: ['720p'], tracks: 'AVC · AAC 2.0', langs: 'EN · CZ', root: 'ARCHIVE', size: 2_130_000_000 }
	];
</script>

<Panel>
	<div class="title">
		<div class="poster"><Poster id={charade.id} title={charade.title} year={charade.year} caption={false} /></div>
		<div class="info">
			<span class="name">{charade.title}</span>
			<span class="sub">{charade.year} · Stanley Donen · {formatDuration(113, i18n.locale)}</span>
			<span class="play"><Play size={13} fill="currentColor" />{t.excerpt.play}</span>
		</div>
	</div>
	<div class="label">{t.excerpt.versions}</div>
	<ul>
		{#each VERSIONS as v (v.root)}
			<li class:default={v.isDefault}>
				<span class="badges">{#each v.badges as b (b)}<TechBadge label={b} />{/each}</span>
				<span class="tracks">{v.tracks}<small>{v.langs}</small></span>
				<span class="meta">
					{#if v.isDefault}<em>{t.excerpt.defaultVersion}</em>{/if}
					<code>{v.root}</code>
					<span class="size">{formatSize(v.size, i18n.locale)}</span>
				</span>
			</li>
		{/each}
	</ul>
</Panel>

<style>
	.title {
		display: flex;
		gap: 16px;
		align-items: flex-end;
	}
	.poster {
		width: 84px;
		flex: none;
	}
	.info {
		display: flex;
		flex-direction: column;
		gap: 4px;
		min-width: 0;
	}
	.name {
		font-size: 20px;
		font-weight: 700;
		letter-spacing: -0.02em;
	}
	.sub {
		color: var(--text-2);
		font-size: 13px;
	}
	.play {
		align-self: flex-start;
		display: inline-flex;
		align-items: center;
		gap: 6px;
		margin-top: 8px;
		padding: 7px 14px;
		border-radius: var(--radius);
		background: var(--amber);
		color: var(--amber-ink);
		font-weight: 600;
		font-size: 13px;
	}
	.label {
		margin: 20px 0 10px;
		font-size: 13px;
		font-weight: 600;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	li {
		display: grid;
		grid-template-columns: 96px minmax(0, 1fr) auto;
		align-items: center;
		gap: 12px;
		padding: 10px 12px;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--bg);
		font-size: 12.5px;
	}
	li.default {
		border-color: rgb(245 184 61 / 0.45);
	}
	.badges {
		display: flex;
		gap: 4px;
		flex-wrap: wrap;
	}
	.badges :global(.badge) {
		background: var(--tile);
	}
	.badges :global(.badge.premium) {
		background: var(--amber);
	}
	.tracks {
		display: flex;
		flex-direction: column;
		color: var(--text);
		min-width: 0;
	}
	.tracks small {
		color: var(--text-2);
		font-size: 11.5px;
	}
	.meta {
		display: flex;
		align-items: center;
		gap: 10px;
		color: var(--text-2);
	}
	em {
		font-style: normal;
		font-size: 11px;
		font-weight: 600;
		color: var(--amber);
	}
	code {
		font-size: 11px;
		padding: 2px 6px;
		border-radius: var(--radius-xs);
		background: var(--tile);
	}
	.size {
		min-width: 56px;
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
	@media (max-width: 520px) {
		li {
			grid-template-columns: minmax(0, 1fr) auto;
		}
		.tracks {
			grid-column: 1 / -1;
			grid-row: 2;
		}
		code {
			display: none;
		}
	}
</style>
