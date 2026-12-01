<script lang="ts">
	import ClientGrid from '#lib/components/ClientGrid.svelte';
	import DownloadTable from '#lib/components/DownloadTable.svelte';
	import FeatureRow from '#lib/components/FeatureRow.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Section from '#lib/components/Section.svelte';
	import ServerInfo from '#lib/components/ServerInfo.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import FoundFilesExcerpt from '#lib/components/excerpts/FoundFilesExcerpt.svelte';
	import PairingExcerpt from '#lib/components/excerpts/PairingExcerpt.svelte';
	import PlaybackExcerpt from '#lib/components/excerpts/PlaybackExcerpt.svelte';
	import PluginsExcerpt from '#lib/components/excerpts/PluginsExcerpt.svelte';
	import VersionsExcerpt from '#lib/components/excerpts/VersionsExcerpt.svelte';
	import { useI18n } from '#lib/i18n/index.ts';

	let { data } = $props();

	const i18n = useI18n();
	let t = $derived(i18n.t);
	let f = $derived(t.features);
</script>

<SiteHeader />

<main>
	<Hero release={data.release} />

	<Section id="features" title={f.title}>
		<FeatureRow title={f.library.title} body={f.library.body} meta={f.library.meta}>
			<VersionsExcerpt />
		</FeatureRow>
		<FeatureRow title={f.adding.title} body={f.adding.body} meta={f.adding.meta} reverse>
			<FoundFilesExcerpt />
		</FeatureRow>
		<FeatureRow title={f.playback.title} body={f.playback.body} meta={f.playback.meta}>
			<PlaybackExcerpt />
		</FeatureRow>
		<FeatureRow title={f.household.title} body={f.household.body} meta={f.household.meta} reverse>
			<PairingExcerpt />
		</FeatureRow>
		<FeatureRow title={f.admin.title} body={f.admin.body} meta={f.admin.meta}>
			<PluginsExcerpt />
		</FeatureRow>
	</Section>

	<Section id="apps" title={t.apps.title} lead={t.apps.lead} alt>
		<ClientGrid />
	</Section>

	<Section id="download" title={t.download.title}>
		<DownloadTable release={data.release} />
	</Section>

	<Section id="server" title={t.server.title} lead={t.server.lead} alt>
		<ServerInfo />
	</Section>
</main>

<SiteFooter />
