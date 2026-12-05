<script lang="ts">
	import { useI18n } from '#lib/i18n/index.ts';
	import { INSTALL, INSTALL_GUIDE, LICENSE_URL, SERVER_REPO } from '#lib/links.ts';
	import { BookOpen, Database, FileVideo, HardDrive, Network, Scale, Server } from '@lucide/svelte';
	import Button from './Button.svelte';
	import CopyCommand from './CopyCommand.svelte';
	import GitHubIcon from './GitHubIcon.svelte';

	const i18n = useI18n();
	let s = $derived(i18n.t.server);

	let items = $derived([
		{ icon: Server, title: s.os, note: s.osNote },
		{ icon: Database, title: s.db, note: s.dbNote },
		{ icon: FileVideo, title: s.media, note: s.mediaNote },
		{ icon: Network, title: s.port, note: s.portNote },
		{ icon: HardDrive, title: s.storage, note: s.storageNote }
	]);

	let steps = $derived([
		{ title: s.steps.source, command: INSTALL.source },
		{ title: s.steps.deps, note: s.steps.depsNote, command: INSTALL.deps },
		{ title: s.steps.build, command: INSTALL.build },
		{ title: s.steps.service, note: s.steps.serviceNote, command: INSTALL.service }
	]);
</script>

<div class="server">
	<ul class="reqs">
		{#each items as item (item.title)}
			<li>
				<span class="icon"><item.icon size={18} /></span>
				<span><b>{item.title}</b><small>{item.note}</small></span>
			</li>
		{/each}
	</ul>

	<div class="install">
		<div class="intro">
			<h3>{s.install}</h3>
			<p>{s.installLead}</p>
			<div class="actions">
				<Button href={INSTALL_GUIDE} external><BookOpen size={16} />{s.guide}</Button>
				<Button href={SERVER_REPO} variant="secondary" external><GitHubIcon size={16} />{s.code}</Button>
			</div>
			<p class="other">{s.other}</p>
			<p class="license">
				<Scale size={15} />
				<a href={LICENSE_URL} target="_blank" rel="noopener">{s.license}</a>
			</p>
		</div>

		<ol class="steps">
			{#each steps as step, i (step.command)}
				<li>
					<span class="num" aria-hidden="true">{i + 1}</span>
					<div>
						<b>{step.title}</b>
						{#if step.note}<small>{step.note}</small>{/if}
						<CopyCommand command={step.command} />
					</div>
				</li>
			{/each}
		</ol>
	</div>
</div>

<style>
	.reqs {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
		gap: 12px;
	}
	.reqs li {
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
	.install {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: clamp(28px, 5vw, 64px);
		margin-top: 40px;
		padding: clamp(24px, 4vw, 40px);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		background: var(--card);
	}
	h3 {
		font-size: 22px;
		font-weight: 650;
		letter-spacing: -0.02em;
	}
	.intro > p {
		margin-top: 12px;
		color: var(--text-2);
		font-size: 15px;
		line-height: 1.6;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 24px;
	}
	.intro .other {
		margin-top: 24px;
		font-size: 14px;
	}
	.intro .license {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 10px;
		font-size: 14px;
	}
	.license :global(svg) {
		flex: none;
		color: var(--amber);
	}
	.license a {
		color: var(--text-2);
		text-decoration: underline;
		text-decoration-color: var(--text-3);
		text-underline-offset: 4px;
	}
	.license a:hover {
		color: var(--text);
	}
	.steps {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 22px;
	}
	.steps li {
		display: flex;
		gap: 14px;
	}
	.steps li > div {
		flex: 1;
		min-width: 0;
	}
	.num {
		display: grid;
		place-items: center;
		flex: none;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: var(--amber-bg);
		color: var(--amber);
		font-size: 13px;
		font-weight: 650;
	}
	@media (max-width: 860px) {
		.install {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
