<script lang="ts">
	import { useI18n } from '#lib/i18n/index.ts';
	import { film } from '#lib/library.ts';
	import { Cast, Pause, SkipBack, SkipForward } from '@lucide/svelte';
	import Panel from '../Panel.svelte';
	import Poster from '../Poster.svelte';

	const i18n = useI18n();
	let t = $derived(i18n.t);
	const general = film('the-general');

	let rows = $derived([
		{ label: t.excerpt.container, value: 'MKV → MP4', state: '', changed: false },
		{ label: t.excerpt.video, value: 'H.264 High · 1080p · 23.976 fps', state: t.excerpt.copied, changed: false },
		{ label: t.excerpt.audio, value: 'FLAC 2.0 → AAC 2.0', state: t.excerpt.converted, changed: true },
		{ label: t.excerpt.subtitles, value: 'CZ · SRT', state: t.excerpt.copied, changed: false }
	]);
</script>

<Panel>
	<div class="now">
		<div class="poster"><Poster id={general.id} title={general.title} year={general.year} caption={false} /></div>
		<div class="track">
			<span class="name">{general.title} <small>({general.year})</small></span>
			<div class="scrub"><span></span><i></i></div>
			<div class="times"><span>0:31:12</span><span>1:18:46</span></div>
			<div class="controls" aria-hidden="true">
				<SkipBack size={16} />
				<span class="pp"><Pause size={16} fill="currentColor" /></span>
				<SkipForward size={16} />
			</div>
		</div>
	</div>

	<div class="info">
		<div class="head">
			<span>{t.excerpt.playbackInfo}</span>
			<span class="method">{t.excerpt.method}: <b>{t.excerpt.remux}</b></span>
		</div>
		<dl>
			{#each rows as row (row.label)}
				<div>
					<dt>{row.label}</dt>
					<dd>
						<code>{row.value}</code>
						{#if row.state}<span class="state" class:changed={row.changed}>{row.state}</span>{/if}
					</dd>
				</div>
			{/each}
		</dl>
	</div>

	<div class="resume"><Cast size={15} />{t.excerpt.resume}</div>
</Panel>

<style>
	.now {
		display: flex;
		gap: 16px;
		align-items: center;
	}
	.poster {
		width: 64px;
		flex: none;
	}
	.track {
		flex: 1;
		min-width: 0;
	}
	.name {
		font-weight: 600;
		font-size: 15px;
	}
	.name small {
		color: var(--text-2);
		font-weight: 400;
		font-size: inherit;
	}
	.scrub {
		position: relative;
		height: 4px;
		margin-top: 14px;
		border-radius: 2px;
		background: var(--raised);
	}
	.scrub span {
		position: absolute;
		inset: 0 auto 0 0;
		width: 40%;
		border-radius: 2px;
		background: var(--amber);
	}
	.scrub i {
		position: absolute;
		top: 50%;
		left: 40%;
		width: 12px;
		height: 12px;
		margin: -6px 0 0 -6px;
		border-radius: 50%;
		background: var(--text);
	}
	.times {
		display: flex;
		justify-content: space-between;
		margin-top: 8px;
		color: var(--text-2);
		font-size: 11.5px;
		font-variant-numeric: tabular-nums;
	}
	.controls {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 18px;
		margin-top: 4px;
		color: var(--text-2);
	}
	.pp {
		display: grid;
		place-items: center;
		width: 34px;
		height: 34px;
		border-radius: 50%;
		background: var(--text);
		color: var(--bg);
	}
	.info {
		margin-top: 18px;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--bg);
	}
	.head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 8px;
		padding: 10px 12px;
		border-bottom: 1px solid var(--border);
		font-size: 12.5px;
		font-weight: 600;
	}
	.method {
		font-weight: 400;
		color: var(--text-2);
	}
	.method b {
		color: var(--amber);
		font-weight: 600;
	}
	dl {
		margin: 0;
		padding: 6px 12px 8px;
	}
	dl div {
		display: grid;
		grid-template-columns: minmax(80px, auto) minmax(0, 1fr);
		gap: 12px;
		padding: 5px 0;
		font-size: 12.5px;
	}
	dt {
		color: var(--text-2);
	}
	dd {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		margin: 0;
		min-width: 0;
	}
	dd code {
		color: var(--text);
		font-size: 12px;
	}
	.state {
		font-size: 11px;
		color: var(--text-3);
	}
	.state.changed {
		color: var(--amber);
	}
	.resume {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 14px;
		color: var(--text-2);
		font-size: 12.5px;
	}
</style>
