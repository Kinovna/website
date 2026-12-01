<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Lock } from '@lucide/svelte';

	let { address, label, children }: { address: string; label?: string; children: Snippet } = $props();
</script>

<figure class="frame" aria-label={label}>
	<div class="bar">
		<span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>
		<span class="address"><Lock size={11} aria-hidden="true" />{address}</span>
	</div>
	<div class="body">{@render children()}</div>
</figure>

<style>
	.frame {
		margin: 0;
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		background: var(--bg);
		overflow: hidden;
	}
	.bar {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		height: 38px;
		padding: 0 14px;
		background: var(--surface);
		border-bottom: 1px solid var(--border);
	}
	.lights {
		display: flex;
		gap: 7px;
	}
	.lights i {
		width: 11px;
		height: 11px;
		border-radius: 50%;
		background: var(--raised);
	}
	.address {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		min-width: 0;
		padding: 4px 14px;
		border-radius: var(--radius-sm);
		background: var(--tile);
		color: var(--text-2);
		font-size: 12px;
	}
</style>
