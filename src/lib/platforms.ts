import type { Dictionary } from '#lib/i18n/index.ts';
import type { Release, ReleaseAsset } from '#lib/release.ts';

export type DownloadId = keyof Dictionary['download']['names'];

interface DownloadDef {
	id: DownloadId;
	pattern: RegExp;
	command?: (file: string) => string;
}

/** Order of the download table; patterns match the asset names published by the client CI. */
const DOWNLOADS: DownloadDef[] = [
	{ id: 'windows', pattern: /-windows-x64-setup\.exe$/ },
	{ id: 'macos', pattern: /-macos-arm64\.dmg$/, command: () => 'xattr -dr com.apple.quarantine /Applications/Kinovna.app' },
	{ id: 'linux', pattern: /-linux-x86_64\.AppImage$/ },
	{ id: 'linuxDeb', pattern: /-linux-amd64\.deb$/, command: (f) => `sudo apt install mpv ./${f}` },
	{ id: 'android', pattern: /^kinovna-android-[\d.]+\.apk$/ },
	{ id: 'androidtv', pattern: /^kinovna-androidtv-[\d.]+\.apk$/, command: (f) => `adb install ${f}` },
	{ id: 'ios', pattern: /^kinovna-ios-.*\.ipa$/ },
	{ id: 'appletv', pattern: /^kinovna-tvos-.*\.ipa$/ },
	{ id: 'webos', pattern: /\.ipk$/, command: (f) => `ares-install ${f}` },
	{ id: 'tizen', pattern: /\.wgt$/, command: (f) => `tizen install -n ${f}` }
];

export interface Download {
	id: DownloadId;
	asset: ReleaseAsset;
	command?: string;
}

/** Version in an asset name (`kinovna-android-0.1.28.apk` → [0, 1, 28]); dev builds have none. */
function assetVersion(name: string): number[] | undefined {
	return name.match(/-(\d+(?:\.\d+)+)[-.]/)?.[1].split('.').map(Number);
}

function newer(a: number[], b: number[]): boolean {
	for (let i = 0; i < Math.max(a.length, b.length); i++) {
		const d = (a[i] ?? 0) - (b[i] ?? 0);
		if (d) return d > 0;
	}
	return false;
}

/** A release keeps older files next to the new ones: the newest versioned file per platform wins. */
function pick(release: Release, pattern: RegExp): ReleaseAsset | undefined {
	let best: { asset: ReleaseAsset; version: number[] } | undefined;
	for (const asset of release.assets) {
		const v = assetVersion(asset.name);
		if (!v || asset.name.includes('-dev-') || !pattern.test(asset.name)) continue;
		if (!best || newer(v, best.version)) best = { asset, version: v };
	}
	return best?.asset;
}

export function downloads(release: Release): Download[] {
	return DOWNLOADS.flatMap((def) => {
		const asset = pick(release, def.pattern);
		return asset ? [{ id: def.id, asset, command: def.command?.(asset.name) }] : [];
	});
}

export const anchor = (id: DownloadId) => `dl-${id}`;
