<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		title,
		body,
		meta,
		reverse = false,
		children
	}: { title: string; body: string; meta: string; reverse?: boolean; children: Snippet } = $props();
</script>

<article class:reverse>
	<div class="copy">
		<h3>{title}</h3>
		<p>{body}</p>
		<p class="meta">{meta}</p>
	</div>
	<div class="visual">{@render children()}</div>
</article>

<style>
	article {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
		align-items: center;
		gap: clamp(32px, 6vw, 88px);
		padding: clamp(40px, 6vw, 72px) 0;
	}
	article:first-of-type {
		padding-top: 0;
	}
	article + :global(article) {
		border-top: 1px solid var(--border);
	}
	.reverse .copy {
		order: 2;
	}
	h3 {
		font-size: clamp(22px, 2.3vw, 28px);
		line-height: 1.2;
		font-weight: 700;
		letter-spacing: -0.02em;
	}
	p {
		margin-top: 14px;
		color: var(--text-2);
		font-size: 16.5px;
		max-width: 52ch;
	}
	.meta {
		margin-top: 20px;
		padding-top: 16px;
		border-top: 1px solid var(--border);
		color: var(--text-3);
		font-size: 13px;
	}
	.visual {
		min-width: 0;
	}
	@media (max-width: 900px) {
		article {
			grid-template-columns: minmax(0, 1fr);
		}
		.reverse .copy {
			order: 0;
		}
	}
</style>
