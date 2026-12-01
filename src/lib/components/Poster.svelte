<script lang="ts">
	import { asset } from '$app/paths';
	import { Check } from '@lucide/svelte';
	import TechBadge from './TechBadge.svelte';

	type Asset = Parameters<typeof asset>[0];

	let {
		id,
		title,
		year,
		badges = [],
		watched = false,
		watchedLabel = '',
		progress = 0,
		caption = true,
		eager = false
	}: {
		id: string;
		title: string;
		year: number;
		badges?: string[];
		watched?: boolean;
		watchedLabel?: string;
		progress?: number;
		caption?: boolean;
		eager?: boolean;
	} = $props();
</script>

<figure class="poster">
	<div class="art">
		<picture>
			<source srcset={asset(`posters/${id}.avif` as Asset)} type="image/avif" />
			<img
				src={asset(`posters/${id}.webp` as Asset)}
				alt={caption ? '' : `${title} (${year})`}
				width="300"
				height="450"
				loading={eager ? 'eager' : 'lazy'}
				decoding="async"
			/>
		</picture>
		{#if watched}
			<span class="watched" title={watchedLabel}><Check size={12} strokeWidth={3} /></span>
		{/if}
		{#if badges.length}
			<span class="badges">
				{#each badges as label (label)}<TechBadge {label} />{/each}
			</span>
		{/if}
		{#if progress > 0}
			<span class="progress"><span style:width="{progress * 100}%"></span></span>
		{/if}
	</div>
	{#if caption}
		<figcaption>
			<span class="title" {title}>{title}</span>
			<span class="year">{year}</span>
		</figcaption>
	{/if}
</figure>

<style>
	.poster {
		margin: 0;
		min-width: 0;
	}
	.art {
		position: relative;
		aspect-ratio: 2 / 3;
		border-radius: var(--radius-sm);
		overflow: hidden;
		background: var(--tile);
		box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.04);
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.watched {
		position: absolute;
		top: 6px;
		right: 6px;
		display: grid;
		place-items: center;
		width: 20px;
		height: 20px;
		border-radius: 50%;
		background: var(--amber);
		color: var(--amber-ink);
	}
	.badges {
		position: absolute;
		left: 6px;
		right: 6px;
		bottom: 8px;
		display: flex;
		flex-wrap: wrap;
		gap: 3px;
	}
	.progress {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 3px;
		background: rgb(0 0 0 / 0.6);
	}
	.progress span {
		display: block;
		height: 100%;
		background: var(--amber);
	}
	figcaption {
		display: flex;
		flex-direction: column;
		margin-top: 8px;
		min-width: 0;
	}
	.title {
		font-size: 12.5px;
		font-weight: 500;
		color: var(--text);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.year {
		font-size: 11.5px;
		color: var(--text-2);
	}
</style>
