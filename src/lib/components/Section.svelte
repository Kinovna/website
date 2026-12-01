<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		id,
		title,
		lead,
		alt = false,
		children
	}: { id: string; title: string; lead?: string; alt?: boolean; children: Snippet } = $props();
</script>

<section {id} class:alt aria-labelledby="{id}-title">
	<div class="wrap">
		<header>
			<h2 id="{id}-title">{title}</h2>
			{#if lead}<p>{lead}</p>{/if}
		</header>
		{@render children()}
	</div>
</section>

<style>
	section {
		padding: clamp(72px, 10vw, 128px) 0;
		border-top: 1px solid var(--border);
	}
	.alt {
		background: var(--surface);
	}
	header {
		max-width: 720px;
		margin-bottom: clamp(36px, 5vw, 56px);
	}
	h2 {
		font-size: clamp(30px, 3.6vw, 44px);
		line-height: 1.1;
		font-weight: 700;
		letter-spacing: -0.03em;
	}
	p {
		margin-top: 14px;
		color: var(--text-2);
		font-size: 17px;
	}
</style>
