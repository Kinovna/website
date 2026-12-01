<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		href,
		variant = 'primary',
		size = 'md',
		external = false,
		children
	}: {
		href: string;
		variant?: 'primary' | 'secondary';
		size?: 'sm' | 'md' | 'lg';
		external?: boolean;
		children: Snippet;
	} = $props();
</script>

<a
	class="btn {variant} {size}"
	{href}
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener' : undefined}
>
	{@render children()}
</a>

<style>
	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		border-radius: var(--radius);
		font-weight: 600;
		line-height: 1;
		white-space: nowrap;
		border: 1px solid transparent;
		transition:
			background-color 0.15s ease,
			border-color 0.15s ease,
			color 0.15s ease;
	}
	.sm {
		padding: 8px 12px;
		font-size: 13px;
	}
	.md {
		padding: 10px 16px;
		font-size: 14px;
	}
	.lg {
		padding: 14px 22px;
		font-size: 15px;
	}
	.primary {
		background: var(--amber);
		color: var(--amber-ink);
	}
	.primary:hover {
		background: var(--amber-hover);
		color: var(--amber-ink);
	}
	.secondary {
		background: var(--tile);
		border-color: var(--border);
		color: var(--text);
	}
	.secondary:hover {
		border-color: var(--text-3);
		background: var(--raised);
		color: var(--text);
	}
	.btn :global(svg) {
		flex: none;
	}
</style>
