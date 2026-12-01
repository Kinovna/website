<script lang="ts">
	let { label }: { label: string } = $props();

	const PREMIUM = new Set(['4K', 'HDR10', 'HDR10+', 'Dolby Vision']);
</script>

<span class="badge" class:premium={PREMIUM.has(label)}>{label}</span>

<style>
	.badge {
		display: inline-block;
		padding: 3px 5px;
		border-radius: var(--radius-xs);
		background: rgb(7 7 11 / 0.78);
		color: var(--text);
		font-size: 10.5px;
		font-weight: 600;
		line-height: 1.1;
		letter-spacing: 0.01em;
		white-space: nowrap;
	}
	.premium {
		background: var(--amber);
		color: var(--amber-ink);
	}
</style>
