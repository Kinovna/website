export interface ReleaseAsset {
	name: string;
	size: number;
	url: string;
}

export interface Release {
	tag: string;
	published: string;
	url: string;
	assets: ReleaseAsset[];
}

export const RELEASES_URL = 'https://github.com/Kinovna/kinovna-releases/releases';

export function version(release: Release): string {
	return release.tag.replace(/^v/, '');
}
