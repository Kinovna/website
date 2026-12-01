// Downloads public-domain film posters from Wikimedia Commons and writes
// static/posters/<id>.{avif,webp} plus src/lib/posters.json (attribution).
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cacheDir = join(root, '.cache', 'posters-src');
const outDir = join(root, 'static', 'posters');
const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'kinovna-website-build/1.0 (static site build script)';
const WIDTH = 300;
const HEIGHT = 450;

const POSTERS = [
	{ id: 'metropolis', title: 'Metropolis', year: 1927, file: 'File:Boris Bilinski (1900-1948) Plakat für den Film Metropolis (3).jpg' },
	{ id: 'the-general', title: 'The General', year: 1926, file: 'File:The General (1926) - Movie Poster 2.png' },
	{ id: 'charade', title: 'Charade', year: 1963, file: 'File:Charade (1963 poster).jpg' },
	{ id: 'caligari', title: 'The Cabinet of Dr. Caligari', year: 1920, file: 'File:The Cabinet of Doctor Caligari Movie poster.jpg' },
	{ id: 'night-of-the-living-dead', title: 'Night of the Living Dead', year: 1968, file: 'File:Night Of The Living Dead (1968) - Poster.jpg' },
	{ id: 'his-girl-friday', title: 'His Girl Friday', year: 1940, file: 'File:His Girl Friday (1940 poster).jpg' },
	{ id: 'the-gold-rush', title: 'The Gold Rush', year: 1925, file: 'File:Gold rush poster.jpg' },
	{ id: 'potemkin', title: 'Battleship Potemkin', year: 1925, file: 'File:Vintage Potemkin.jpg' },
	{ id: 'safety-last', title: 'Safety Last!', year: 1923, file: 'File:Safety last poster.jpg' }
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function imageInfo() {
	const url = new URL(API);
	url.search = new URLSearchParams({
		action: 'query',
		format: 'json',
		titles: POSTERS.map((p) => p.file).join('|'),
		prop: 'imageinfo',
		iiprop: 'url|extmetadata',
		iiurlwidth: String(WIDTH * 2),
		iiextmetadatafilter: 'LicenseShortName|Artist'
	}).toString();
	const res = await fetch(url, { headers: { 'User-Agent': UA } });
	if (!res.ok) throw new Error(`Commons API ${res.status}`);
	const json = await res.json();
	const byTitle = new Map();
	const normalized = new Map((json.query.normalized ?? []).map((n) => [n.to, n.from]));
	for (const page of Object.values(json.query.pages)) {
		byTitle.set(normalized.get(page.title) ?? page.title, page);
	}
	return byTitle;
}

await mkdir(cacheDir, { recursive: true });
await mkdir(outDir, { recursive: true });

const info = await imageInfo();
const credits = [];

for (const poster of POSTERS) {
	const page = info.get(poster.file);
	const ii = page?.imageinfo?.[0];
	if (!ii) throw new Error(`Missing on Commons: ${poster.file}`);
	const license = ii.extmetadata?.LicenseShortName?.value ?? '';
	if (!/public domain/i.test(license)) throw new Error(`${poster.file} is not public domain (${license})`);

	const res = await fetch(ii.thumburl, { headers: { 'User-Agent': UA } });
	if (!res.ok) throw new Error(`Download ${poster.id}: ${res.status}`);
	const src = Buffer.from(await res.arrayBuffer());
	await writeFile(join(cacheDir, `${poster.id}.src`), src);

	const image = sharp(src).resize(WIDTH, HEIGHT, { fit: 'cover', position: 'attention' });
	await image.clone().avif({ quality: 55 }).toFile(join(outDir, `${poster.id}.avif`));
	await image.clone().webp({ quality: 78 }).toFile(join(outDir, `${poster.id}.webp`));

	credits.push({ id: poster.id, title: poster.title, year: poster.year, source: ii.descriptionurl, license });
	console.log(`ok  ${poster.id}`);
	await sleep(800);
}

await writeFile(join(root, 'src', 'lib', 'posters.json'), JSON.stringify(credits, null, '\t') + '\n');
console.log(`${credits.length} posters written`);
