<script lang="ts">
	import { useI18n } from '#lib/i18n/index.ts';
	import { anchor, type DownloadId } from '#lib/platforms.ts';
	import {
		Globe,
		Laptop,
		Monitor,
		Smartphone,
		SquareTerminal,
		TabletSmartphone,
		Tv,
		TvMinimal
	} from '@lucide/svelte';
	import type { Component } from 'svelte';

	const i18n = useI18n();
	let a = $derived(i18n.t.apps);
	let names = $derived(i18n.t.download.names);

	interface Item {
		icon: Component;
		name: string;
		note: string;
		href: string;
	}

	const dl = (id: DownloadId) => `#${anchor(id)}`;

	let groups = $derived<{ title: string; items: Item[] }[]>([
		{
			title: a.desktop,
			items: [
				{ icon: Monitor, name: names.windows, note: a.windows, href: dl('windows') },
				{ icon: Laptop, name: names.macos, note: a.macos, href: dl('macos') },
				{ icon: SquareTerminal, name: 'Linux', note: a.linux, href: dl('linux') }
			]
		},
		{
			title: a.mobile,
			items: [
				{ icon: Smartphone, name: names.android, note: a.android, href: dl('android') },
				{ icon: TabletSmartphone, name: 'iOS', note: a.ios, href: dl('ios') }
			]
		},
		{
			title: a.tv,
			items: [
				{ icon: Tv, name: 'Android TV', note: a.androidtv, href: dl('androidtv') },
				{ icon: TvMinimal, name: names.appletv, note: a.appletv, href: dl('appletv') },
				{ icon: Tv, name: names.webos, note: a.webos, href: dl('webos') },
				{ icon: Tv, name: names.tizen, note: a.tizen, href: dl('tizen') }
			]
		},
		{
			title: a.browser,
			items: [{ icon: Globe, name: 'Web', note: a.web, href: '#server' }]
		}
	]);
</script>

<div class="grid">
	{#each groups as group (group.title)}
		<div class="group">
			<h3>{group.title}</h3>
			<ul>
				{#each group.items as item (item.href)}
					<li>
						<a href={item.href}>
							<span class="icon"><item.icon size={18} /></span>
							<span class="text">
								<span class="name">{item.name}</span>
								<span class="note">{item.note}</span>
							</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</div>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1px;
		border: 1px solid var(--border);
		border-radius: var(--radius-xl);
		background: var(--border);
		overflow: hidden;
	}
	.group {
		padding: 22px 16px 16px;
		background: var(--card);
	}
	h3 {
		margin: 0 8px 12px;
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0;
		color: var(--text-2);
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	a {
		display: flex;
		align-items: flex-start;
		gap: 12px;
		padding: 10px 8px;
		border-radius: var(--radius);
		color: var(--text);
		transition: background-color 0.15s ease;
	}
	a:hover {
		background: var(--tile);
		color: var(--text);
	}
	.icon {
		display: grid;
		place-items: center;
		flex: none;
		width: 36px;
		height: 36px;
		border-radius: var(--radius);
		background: var(--tile);
		color: var(--text-2);
	}
	a:hover .icon {
		color: var(--amber);
	}
	.text {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}
	.name {
		font-weight: 600;
		font-size: 14.5px;
	}
	.note {
		color: var(--text-2);
		font-size: 13px;
		line-height: 1.4;
	}
	@media (max-width: 1000px) {
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 560px) {
		.grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
