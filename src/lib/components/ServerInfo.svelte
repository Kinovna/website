<script lang="ts">
	import { useI18n } from '#lib/i18n/index.ts';
	import { Database, FileVideo, HardDrive, Info, Network, Server } from '@lucide/svelte';

	const i18n = useI18n();
	let s = $derived(i18n.t.server);

	let items = $derived([
		{ icon: Server, title: s.os, note: s.osNote },
		{ icon: Database, title: s.db, note: s.dbNote },
		{ icon: FileVideo, title: s.media, note: s.mediaNote },
		{ icon: Network, title: s.port, note: s.portNote },
		{ icon: HardDrive, title: s.storage, note: s.storageNote }
	]);
</script>

<div class="server">
	<ul>
		{#each items as item (item.title)}
			<li>
				<span class="icon"><item.icon size={18} /></span>
				<span><b>{item.title}</b><small>{item.note}</small></span>
			</li>
		{/each}
	</ul>
	<p class="note"><Info size={18} />{s.availability}</p>
</div>

<style>
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
		gap: 12px;
	}
	li {
		display: flex;
		gap: 14px;
		padding: 18px;
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		background: var(--card);
	}
	.icon {
		display: grid;
		place-items: center;
		flex: none;
		width: 38px;
		height: 38px;
		border-radius: var(--radius);
		background: var(--tile);
		color: var(--text-2);
	}
	b {
		display: block;
		font-weight: 600;
		font-size: 15px;
	}
	small {
		display: block;
		margin-top: 2px;
		color: var(--text-2);
		font-size: 13.5px;
		line-height: 1.45;
	}
	.note {
		display: flex;
		gap: 12px;
		margin-top: 20px;
		padding: 16px 18px;
		border: 1px solid rgb(245 184 61 / 0.3);
		border-radius: var(--radius-lg);
		background: var(--amber-bg);
		color: var(--text);
		font-size: 15px;
	}
	.note :global(svg) {
		flex: none;
		margin-top: 2px;
		color: var(--amber);
	}
</style>
