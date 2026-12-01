<script lang="ts">
	import { useI18n } from '#lib/i18n/index.ts';
	import { Check, Copy } from '@lucide/svelte';

	let { command }: { command: string } = $props();

	const i18n = useI18n();
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		await navigator.clipboard.writeText(command);
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 1600);
	}
</script>

<div class="cmd">
	<code>{command}</code>
	<button type="button" onclick={copy} aria-live="polite">
		{#if copied}<Check size={14} />{i18n.t.download.copied}{:else}<Copy size={14} />{i18n.t.download.copy}{/if}
	</button>
</div>

<style>
	.cmd {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 10px;
		padding: 6px 6px 6px 12px;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--bg);
	}
	code {
		flex: 1;
		min-width: 0;
		overflow-x: auto;
		white-space: nowrap;
		color: var(--text);
		font-size: 12.5px;
		scrollbar-width: none;
	}
	button {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		flex: none;
		padding: 6px 10px;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--tile);
		color: var(--text-2);
		font: inherit;
		font-size: 12px;
		cursor: pointer;
	}
	button:hover {
		color: var(--text);
		border-color: var(--text-3);
	}
</style>
