<script lang="ts">
	import { fmt, useI18n } from '#lib/i18n/index.ts';
	import Logo from '../Logo.svelte';

	const i18n = useI18n();
	let t = $derived(i18n.t);
	const SERVER = 'kinovna.home';
	const CODE = ['K', '7', 'Q', '4', 'M', 'D'];

	let profiles = $derived([
		{ name: 'Eva', color: '#3b2f57', active: false },
		{ name: 'Tomáš', color: '#1f3b4d', active: true },
		{ name: t.excerpt.kids, color: '#4a2f22', active: false }
	]);
</script>

<div class="scene">
	<div class="tv">
		<div class="screen">
			<Logo size={26} />
			<span class="title">{fmt(t.excerpt.tvTitle, { server: SERVER })}</span>
			<span class="step">{fmt(t.excerpt.tvStep, { url: `${SERVER}/pair` })}</span>
			<span class="code" aria-label={CODE.join('')}>
				{#each CODE as c, i (i)}<span class:gap={i === 3}>{c}</span>{/each}
			</span>
			<span class="valid">{fmt(t.excerpt.tvValid, { minutes: 10 })}</span>
		</div>
		<span class="stand" aria-hidden="true"></span>
	</div>

	<div class="profiles">
		<span class="who">{t.excerpt.whoWatches}</span>
		<div class="row">
			{#each profiles as p (p.name)}
				<span class="profile" class:active={p.active}>
					<span class="avatar" style:background={p.color}>{p.name[0]}</span>
					{p.name}
				</span>
			{/each}
		</div>
	</div>
</div>

<style>
	.scene {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.tv {
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.screen {
		width: 100%;
		aspect-ratio: 16 / 9;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 10px;
		padding: 20px;
		border: 10px solid #15151d;
		border-radius: var(--radius-lg);
		background: var(--bg);
		text-align: center;
		box-shadow: 0 0 0 1px var(--border);
	}
	.title {
		margin-top: 6px;
		font-size: clamp(15px, 2.2vw, 19px);
		font-weight: 700;
		letter-spacing: -0.01em;
	}
	.step {
		max-width: 34ch;
		color: var(--text-2);
		font-size: 12.5px;
	}
	.code {
		display: flex;
		gap: 6px;
		margin-top: 4px;
	}
	.code span {
		display: grid;
		place-items: center;
		width: clamp(26px, 4vw, 36px);
		height: clamp(34px, 5vw, 46px);
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--tile);
		font-family: var(--mono);
		font-size: clamp(16px, 2.4vw, 22px);
		font-weight: 600;
	}
	.code .gap {
		margin-left: 10px;
	}
	.valid {
		color: var(--text-3);
		font-size: 11.5px;
	}
	.stand {
		width: 28%;
		height: 10px;
		border-radius: 0 0 6px 6px;
		background: #15151d;
	}
	.profiles {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 14px 16px;
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		background: var(--card);
	}
	.who {
		font-size: 13px;
		font-weight: 600;
	}
	.row {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
	}
	.profile {
		display: flex;
		align-items: center;
		gap: 8px;
		color: var(--text-2);
		font-size: 12.5px;
	}
	.avatar {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		color: var(--text);
		font-weight: 600;
		font-size: 12px;
	}
	.profile.active {
		color: var(--text);
	}
	.profile.active .avatar {
		box-shadow:
			0 0 0 2px var(--card),
			0 0 0 4px var(--amber);
	}
</style>
