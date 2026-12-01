import type { Release } from '#lib/release.ts';
import fallback from './release-fallback.json';

const API = 'https://api.github.com/repos/Kinovna/kinovna-releases/releases/latest';

interface GitHubRelease {
	tag_name: string;
	published_at: string;
	html_url: string;
	assets: { name: string; size: number; browser_download_url: string }[];
}

let cached: Promise<Release> | undefined;

async function fetchLatest(fetcher: typeof fetch): Promise<Release> {
	const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
	if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
	try {
		const res = await fetcher(API, { headers });
		if (!res.ok) throw new Error(`GitHub API ${res.status}`);
		const json = (await res.json()) as GitHubRelease;
		return {
			tag: json.tag_name,
			published: json.published_at,
			url: json.html_url,
			assets: json.assets.map((a) => ({ name: a.name, size: a.size, url: a.browser_download_url }))
		};
	} catch (error) {
		// Rate limits on shared CI runners: build with the committed snapshot instead.
		console.warn(`Latest release not available (${error}), using release-fallback.json`);
		return fallback;
	}
}

/** Latest client release, fetched once per build. */
export function latestRelease(fetcher: typeof fetch): Promise<Release> {
	cached ??= fetchLatest(fetcher);
	return cached;
}
