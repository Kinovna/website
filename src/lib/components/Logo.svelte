<script lang="ts">
	let { size = 28, wordmark = true }: { size?: number; wordmark?: boolean } = $props();
</script>

<span class="logo" style:--size="{size}px">
	<svg viewBox="0 0 512 512" width={size} height={size} aria-hidden="true">
		<rect width="512" height="512" rx="128" fill="#101017" />
		<path
			d="M144 128v256M144 256l144-128M200 216 336 384"
			fill="none"
			stroke="#f5b83d"
			stroke-width="48"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</svg>
	{#if wordmark}<span class="name">Kinovna</span>{/if}
</span>

<style>
	.logo {
		display: inline-flex;
		align-items: center;
		gap: calc(var(--size) * 0.36);
		color: var(--text);
	}
	svg {
		flex: none;
		border-radius: calc(var(--size) * 0.25);
		box-shadow: inset 0 0 0 1px var(--border);
	}
	.name {
		font-weight: 700;
		font-size: calc(var(--size) * 0.62);
		letter-spacing: -0.025em;
		line-height: 1;
	}
</style>
