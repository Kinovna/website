<script lang="ts">
	import { useI18n } from '#lib/i18n/index.ts';
	import { badgeLabels, FILMS } from '#lib/library.ts';
	import {
		ChevronDown,
		Clapperboard,
		Film,
		HardDrive,
		House,
		LayoutDashboard,
		ListVideo,
		Plug,
		Plus,
		Search,
		Tv,
		Users
	} from '@lucide/svelte';
	import Logo from './Logo.svelte';
	import Poster from './Poster.svelte';

	const i18n = useI18n();
	let s = $derived(i18n.t.shot);

	let nav = $derived([
		{ icon: House, label: s.home },
		{ icon: Clapperboard, label: s.library },
		{ icon: Film, label: s.movies, active: true },
		{ icon: Tv, label: s.series },
		{ icon: ListVideo, label: s.lists }
	]);
	let admin = $derived([
		{ icon: LayoutDashboard, label: s.dashboard },
		{ icon: HardDrive, label: s.storage },
		{ icon: Users, label: s.users },
		{ icon: Plug, label: s.plugins }
	]);
	let filters = $derived([s.genre, s.resolution, s.audio]);
</script>

<div class="shot" aria-hidden="true">
	<aside class="side">
		<div class="brand"><Logo size={24} /></div>
		<nav>
			{#each nav as item (item.label)}
				<span class="item" class:active={item.active}><item.icon size={16} />{item.label}</span>
			{/each}
			<span class="group">{s.admin}</span>
			{#each admin as item (item.label)}
				<span class="item"><item.icon size={16} />{item.label}</span>
			{/each}
		</nav>
		<div class="user">
			<span class="avatar">E</span>
			<span class="who"><b>Eva</b><small>admin</small></span>
		</div>
	</aside>

	<div class="main">
		<header>
			<span class="h">{s.movies}</span>
			<span class="add"><Plus size={14} strokeWidth={2.5} />{s.addTitle}</span>
		</header>
		<div class="tabs">
			<span>{s.all}</span><span class="on">{s.movies}</span><span>{s.series}</span>
		</div>
		<div class="filters">
			<span class="search"><Search size={14} />{s.search}</span>
			{#each filters as f (f)}
				<span class="select">{f}: <b>{s.any}</b><ChevronDown size={13} /></span>
			{/each}
		</div>
		<div class="grid">
			{#each FILMS as f, i (f.id)}
				<Poster
					id={f.id}
					title={f.title}
					year={f.year}
					badges={badgeLabels(f.badges, s)}
					watched={f.watched}
					watchedLabel={s.watched}
					progress={f.progress}
					eager={i < 6}
				/>
			{/each}
		</div>
	</div>
</div>

<style>
	.shot {
		display: grid;
		grid-template-columns: 208px minmax(0, 1fr);
		height: clamp(520px, 46vw, 640px);
		overflow: hidden;
		font-size: 13px;
		user-select: none;
	}
	.side {
		display: flex;
		flex-direction: column;
		gap: 18px;
		padding: 16px 12px;
		background: var(--surface);
		border-right: 1px solid var(--border);
	}
	.brand {
		padding: 2px 8px;
	}
	nav {
		display: flex;
		flex-direction: column;
		gap: 2px;
		flex: 1;
	}
	.item {
		display: flex;
		align-items: center;
		gap: 10px;
		height: 34px;
		padding: 0 10px;
		border-radius: var(--radius);
		color: var(--text-2);
		white-space: nowrap;
		overflow: hidden;
	}
	.item.active {
		background: var(--amber-bg);
		color: var(--amber);
	}
	.group {
		margin: 14px 10px 4px;
		font-size: 10.5px;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-3);
	}
	.user {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 12px 8px 0;
		border-top: 1px solid var(--border);
	}
	.avatar {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border-radius: 50%;
		background: #3b2f57;
		color: var(--text);
		font-weight: 600;
	}
	.who {
		display: flex;
		flex-direction: column;
		line-height: 1.25;
	}
	.who b {
		font-weight: 500;
		color: var(--text);
	}
	.who small {
		color: var(--text-2);
		font-size: 11px;
	}

	.main {
		padding: 22px 24px 26px;
		min-width: 0;
	}
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}
	.h {
		margin: 0;
		font-size: 22px;
		font-weight: 700;
		letter-spacing: -0.02em;
	}
	.add {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 7px 12px;
		border-radius: var(--radius);
		background: var(--amber);
		color: var(--amber-ink);
		font-weight: 600;
		font-size: 12.5px;
	}
	.tabs {
		display: flex;
		gap: 22px;
		margin-top: 14px;
		border-bottom: 1px solid var(--border);
		color: var(--text-2);
	}
	.tabs span {
		padding: 8px 0 9px;
		margin-bottom: -1px;
		border-bottom: 2px solid transparent;
	}
	.tabs .on {
		color: var(--text);
		border-color: var(--amber);
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin: 16px 0 18px;
	}
	.filters > span {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		height: 32px;
		padding: 0 10px;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--card);
		color: var(--text-2);
		white-space: nowrap;
	}
	.search {
		flex: 1 1 200px;
		color: var(--text-3) !important;
	}
	.select b {
		font-weight: 500;
		color: var(--text);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
		gap: 16px 14px;
	}

	@media (max-width: 860px) {
		.shot {
			grid-template-columns: minmax(0, 1fr);
			height: auto;
			max-height: 560px;
		}
		.side {
			display: none;
		}
		.main {
			padding: 16px;
		}
		.filters > .select:nth-of-type(n + 3) {
			display: none;
		}
		.grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 12px 10px;
		}
		.grid > :global(:nth-child(n + 7)) {
			display: none;
		}
	}
</style>
