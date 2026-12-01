<script lang="ts">
	import { formatPercent, fmt, useI18n } from '#lib/i18n/index.ts';
	import { film } from '#lib/library.ts';
	import { CircleCheck, FileVideo } from '@lucide/svelte';
	import Panel from '../Panel.svelte';
	import Poster from '../Poster.svelte';
	import TechBadge from '../TechBadge.svelte';

	const i18n = useI18n();
	let t = $derived(i18n.t);
	const suggestion = film('his-girl-friday');
	const auto = film('safety-last');
</script>

<Panel title={t.excerpt.foundFiles}>
	<div class="file">
		<FileVideo size={16} />
		<code>/mnt/media3/incoming/His.Girl.Friday.1940.1080p.BluRay.x264.mkv</code>
	</div>
	<div class="detected">
		<TechBadge label="1080p" /><TechBadge label="AVC" /><TechBadge label="AAC 2.0" /><TechBadge label="EN" />
	</div>
	<div class="suggestion">
		<div class="poster"><Poster id={suggestion.id} title={suggestion.title} year={suggestion.year} caption={false} /></div>
		<div class="what">
			<small>{t.excerpt.suggested}</small>
			<span class="name">{suggestion.title}</span>
			<span class="sub">{suggestion.year} · Howard Hawks</span>
			<span class="match">{fmt(t.excerpt.match, { percent: formatPercent(0.96, i18n.locale) })}</span>
		</div>
	</div>
	<div class="actions">
		<span class="btn primary">{t.shot.addTitle}</span>
		<span class="btn">{t.excerpt.otherTitle}</span>
	</div>
	<div class="auto">
		<CircleCheck size={16} />
		<span><b>{t.excerpt.autoAdded}</b> · {auto.title} ({auto.year})<small>{t.excerpt.autoReason}</small></span>
	</div>
</Panel>

<style>
	.file {
		display: flex;
		align-items: center;
		gap: 10px;
		color: var(--text-2);
		min-width: 0;
	}
	.file code {
		font-size: 12px;
		color: var(--text);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.detected {
		display: flex;
		gap: 4px;
		margin: 10px 0 16px 26px;
	}
	.detected :global(.badge) {
		background: var(--tile);
	}
	.suggestion {
		display: flex;
		gap: 14px;
		padding: 12px;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--bg);
	}
	.poster {
		width: 58px;
		flex: none;
	}
	.what {
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-width: 0;
	}
	small {
		color: var(--text-2);
		font-size: 11.5px;
	}
	.name {
		font-weight: 600;
		font-size: 15px;
	}
	.sub {
		color: var(--text-2);
		font-size: 12.5px;
	}
	.match {
		margin-top: 6px;
		align-self: flex-start;
		padding: 2px 8px;
		border-radius: 999px;
		background: var(--amber-bg);
		color: var(--amber);
		font-size: 11.5px;
		font-weight: 600;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-top: 12px;
	}
	.btn {
		padding: 7px 12px;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--tile);
		font-size: 12.5px;
		font-weight: 500;
	}
	.btn.primary {
		border-color: var(--amber);
		background: var(--amber);
		color: var(--amber-ink);
		font-weight: 600;
	}
	.auto {
		display: flex;
		gap: 10px;
		margin-top: 18px;
		padding-top: 14px;
		border-top: 1px solid var(--border);
		color: var(--text-2);
		font-size: 12.5px;
	}
	.auto :global(svg) {
		flex: none;
		margin-top: 2px;
		color: var(--amber);
	}
	.auto b {
		color: var(--text);
		font-weight: 500;
	}
	.auto small {
		display: block;
	}
</style>
