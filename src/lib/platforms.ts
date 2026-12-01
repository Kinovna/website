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

export function downloads(release: Release): Download[] {
	return DOWNLOADS.flatMap((def) => {
		const asset = release.assets.find((a) => def.pattern.test(a.name));
		return asset ? [{ id: def.id, asset, command: def.command?.(asset.name) }] : [];
	});
}

export const anchor = (id: DownloadId) => `dl-${id}`;
