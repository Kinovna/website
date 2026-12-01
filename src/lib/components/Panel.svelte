<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, children }: { title?: string; children: Snippet } = $props();
</script>

<div class="panel">
	{#if title}<div class="head">{title}</div>{/if}
	<div class="content">{@render children()}</div>
</div>

<style>
	.panel {
		border: 1px solid var(--border);
		border-radius: var(--radius-xl);
		background: var(--card);
		overflow: hidden;
	}
	.head {
		padding: 14px 18px;
		border-bottom: 1px solid var(--border);
		font-size: 14px;
		font-weight: 600;
		color: var(--text);
	}
	.content {
		padding: 18px;
	}
</style>
