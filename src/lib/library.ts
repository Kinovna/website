import posters from './posters.json';

/** `czAudio` / `czSubs` are translated, everything else is a codec or format name. */
export type Badge = string;

export interface Film {
	id: string;
	title: string;
	year: number;
	badges: Badge[];
	watched?: boolean;
	progress?: number;
}

const BADGES: Record<string, Pick<Film, 'badges' | 'watched' | 'progress'>> = {
	charade: { badges: ['4K', 'HDR10', 'czSubs'] },
	'the-general': { badges: ['4K', 'FLAC 2.0'], watched: true },
	'night-of-the-living-dead': { badges: ['4K', 'DTS-HD 2.0'], progress: 0.42 },
	'his-girl-friday': { badges: ['1080p', 'czAudio'] },
	metropolis: { badges: ['1080p', 'DTS-HD 5.1'], watched: true },
	caligari: { badges: ['1080p', 'czSubs'] },
	'the-gold-rush': { badges: ['4K', 'DTS-HD 5.1'] },
	potemkin: { badges: ['1080p', 'czSubs'] },
	'safety-last': { badges: ['1080p', 'FLAC 2.0'], watched: true }
};

export const FILMS: Film[] = Object.keys(BADGES).map((id) => {
	const credit = posters.find((p) => p.id === id);
	if (!credit) throw new Error(`Poster ${id} missing from posters.json`);
	return { id, title: credit.title, year: credit.year, ...BADGES[id] };
});

export function film(id: string): Film {
	const found = FILMS.find((f) => f.id === id);
	if (!found) throw new Error(`Unknown film ${id}`);
	return found;
}

export function badgeLabels(badges: Badge[], shot: { czAudio: string; czSubs: string }): string[] {
	return badges.map((b) => (b === 'czAudio' ? shot.czAudio : b === 'czSubs' ? shot.czSubs : b));
}
