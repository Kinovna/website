import type { Dictionary } from './en';

const sk: Dictionary = {
	meta: {
		title: 'Kinovna — vlastný media server pre filmy a seriály',
		description:
			'Kinovna je media server, ktorý si prevádzkuješ sám. Drží filmy a seriály so všetkými verziami a stopami a prehráva ich bez zmeny v prehliadači, na televízore, v telefóne aj na počítači.'
	},
	nav: {
		features: 'Funkcie',
		apps: 'Aplikácie',
		download: 'Stiahnutie',
		server: 'Server',
		github: 'Kinovna na GitHube',
		menu: 'Otvoriť menu',
		close: 'Zavrieť menu',
		language: 'Jazyk'
	},
	hero: {
		title: 'Vlastný media server pre filmy a seriály.',
		lede: 'Kinovna udržiava poriadok vo filmoch na tvojich diskoch, prečíta každý súbor až po poslednú zvukovú stopu a prehrá ho tak, ako je — v prehliadači, na televízore, v telefóne. Bez prekódovania a bez cloudového účtu.',
		cta: 'Stiahnuť aplikácie',
		secondary: 'Ako beží server',
		version: 'Verzia {version}',
		released: 'vydaná {date}',
		notes: 'Čo je nové',
		shotLabel: 'Knižnica filmov v Kinovne'
	},
	shot: {
		address: 'kinovna.home',
		home: 'Domov',
		library: 'Knižnica',
		movies: 'Filmy',
		series: 'Seriály',
		lists: 'Zoznamy',
		admin: 'Administrácia',
		dashboard: 'Prehľad',
		storage: 'Úložiská',
		users: 'Používatelia',
		plugins: 'Pluginy',
		all: 'Všetko',
		search: 'Hľadať filmy',
		genre: 'Žáner',
		resolution: 'Rozlíšenie',
		audio: 'Jazyk zvuku',
		any: 'Ľubovoľný',
		addTitle: 'Pridať titul',
		watched: 'Pozreté',
		czAudio: 'CZ zvuk',
		czSubs: 'CZ titulky'
	},
	features: {
		title: 'Čo Kinovna dokáže',
		library: {
			title: 'Tituly s verziami, verzie so stopami.',
			body: 'Jeden film môžeš mať na diskoch viackrát — 4K remux na NAS-e, 1080p kópiu pre notebook. Kinovna ich drží ako verzie jedného titulu, každú s vlastnými zvukovými stopami a titulkami, a každá aplikácia si vyberie verziu, ktorú jej obrazovka prehrá.',
			meta: 'Metadáta z TMDB · ČSFD a IMDb pre to, čo TMDB nepozná · vlastné tituly'
		},
		adding: {
			title: 'Čo patrí do knižnice, rozhoduješ ty.',
			body: 'Titul pridáš ručne z TMDB a pripojíš k nemu súbory z disku alebo priamy HTTP odkaz. Skenovanie a sledovanie priečinkov použiješ, keď chceš: jednoznačné súbory — ďalší diel, ďalšia verzia — sa pridajú samy, ostatné počkajú v Nájdených súboroch s návrhom.',
			meta: 'Ručné pridávanie · skenovanie priečinkov · sledovanie zmien · Nájdené súbory'
		},
		playback: {
			title: 'Prehrá sa tak, ako je.',
			body: 'Kinovna pustí súbor priamo, kedykoľvek ho zariadenie vie dekódovať. Keď nesedí len kontajner, prebalí ho; keď nesedí len zvuk, prevedie iba zvuk. Obraz sa nikdy neprekóduje a pokračuješ tam, kde si skončil, na ktoromkoľvek zariadení.',
			meta: 'Priame prehrávanie · prebalenie · prevod iba zvuku · HLS'
		},
		household: {
			title: 'Jeden server pre celú domácnosť.',
			body: 'Profily s vlastnou históriou a zoznamami, oprávnenia podľa rolí, vekové limity pri tituloch. Televízor sa prihlási krátkym kódom z obrazovky — nikto nepíše heslo ovládačom.',
			meta: 'Profily · roly · vekové limity · párovanie televízora kódom'
		},
		admin: {
			title: 'Nastavenia v prehliadači, rozšírenia cez pluginy.',
			body: 'Korene úložiska, vylúčené priečinky, naplánované úlohy aj pravidlá streamu nastavíš v administrácii; konfiguračný súbor drží len to, čo server potrebuje na štart. Pluginy bežia ako samostatné procesy s deklarovanými oprávneniami a inštalujú sa z oficiálneho katalógu.',
			meta: 'Administrácia · naplánované úlohy · katalóg pluginov s aktualizáciami'
		}
	},
	excerpt: {
		versions: 'Verzie',
		play: 'Prehrať',
		defaultVersion: 'Predvolená',
		foundFiles: 'Nájdené súbory',
		suggested: 'Navrhovaný titul',
		match: 'zhoda {percent}',
		addVersion: 'Pridať ako verziu',
		otherTitle: 'Iný titul',
		autoAdded: 'Pridané automaticky',
		autoReason: 'Druhá verzia existujúceho titulu',
		playbackInfo: 'Informácie o prehrávaní',
		method: 'Spôsob',
		remux: 'Prebalenie',
		container: 'Kontajner',
		video: 'Obraz',
		audio: 'Zvuk',
		subtitles: 'Titulky',
		copied: 'bez zmeny',
		converted: 'prevedené',
		resume: 'Pokračovať na televízore v obývačke',
		tvTitle: 'Prihlásenie do {server}',
		tvStep: 'V telefóne otvor {url} a zadaj kód',
		tvValid: 'Kód platí {minutes} min',
		whoWatches: 'Kto pozerá?',
		kids: 'Deti',
		pluginsTitle: 'Pluginy',
		installed: 'Nainštalované',
		update: 'Aktualizovať na {version}',
		catWatch: 'Synchronizácia sledovania',
		catMetadata: 'Metadáta',
		catImport: 'Import knižnice',
		catFiles: 'Súbory'
	},
	apps: {
		title: 'Aplikácia pre každú obrazovku',
		lead: 'Natívne aplikácie pre počítače, telefóny a televízory a webová aplikácia zabudovaná v serveri. Všetky pracujú s tou istou knižnicou.',
		desktop: 'Počítač',
		mobile: 'Telefón a tablet',
		tv: 'Televízor',
		browser: 'Prehliadač',
		windows: 'Windows 10 a 11, 64-bit',
		macos: 'Apple Silicon, M1 a novšie',
		linux: 'AppImage alebo .deb',
		android: 'Telefóny a tablety',
		ios: 'iPhone a iPad',
		androidtv: 'Android TV a Google TV',
		appletv: 'Apple TV s tvOS',
		webos: 'Televízory LG',
		tizen: 'Televízory Samsung',
		web: 'Súčasť servera, nič sa neinštaluje'
	},
	download: {
		title: 'Stiahnutie',
		lead: 'Verzia {version}, vydaná {date}. Inštalačné balíky sú na GitHube.',
		notes: 'Poznámky k vydaniu',
		all: 'Všetky vydania',
		platform: 'Platforma',
		file: 'Súbor',
		size: 'Veľkosť',
		get: 'Stiahnuť',
		copy: 'Kopírovať',
		copied: 'Skopírované',
		names: {
			windows: 'Windows',
			macos: 'macOS',
			linux: 'Linux · AppImage',
			linuxDeb: 'Linux · Debian, Ubuntu',
			android: 'Android',
			androidtv: 'Android TV, Google TV',
			ios: 'iPhone, iPad',
			appletv: 'Apple TV',
			webos: 'LG webOS',
			tizen: 'Samsung Tizen'
		},
		hints: {
			windows: 'Inštalátor s automatickými aktualizáciami.',
			macos: 'Aplikácia zatiaľ nemá notarizáciu od Applu. Po inštalácii raz spusti v Termináli:',
			linux: 'Potrebuje mpv z balíkov tvojej distribúcie.',
			linuxDeb: 'Nainštaluje sa aj s mpv:',
			android: 'Keď sa Android opýta, povoľ inštaláciu aplikácií z tohto zdroja.',
			androidtv: 'Nainštaluj cez aplikáciu Downloader alebo cez ADB:',
			ios: 'Nepodpísané zostavenie — nainštaluj ho cez AltStore alebo Sideloadly so svojím Apple ID.',
			appletv: 'Nepodpísané zostavenie — nainštaluj ho cez Sideloadly alebo Xcode.',
			webos: 'Inštalácia do televízora vo vývojárskom režime:',
			tizen: 'Podpísané certifikátom Samsungu; nainštaluje sa len na televízory zapísané v certifikáte, cez Tizen Studio:'
		}
	},
	server: {
		title: 'Server',
		lead: 'Aplikácie sa pripájajú k serveru Kinovna, ktorý beží u teba doma. Knižnicu, API aj webovú aplikáciu obsluhuje jeden proces.',
		os: 'Linux so systemd',
		osNote: 'pre Rocky Linux 9 a RHEL 9 sú inštalačné skripty',
		db: 'MariaDB 10.5 alebo novšia',
		dbNote: 'migrácie prebehnú pri každom štarte',
		media: 'ffmpeg 7 a MediaInfo',
		mediaNote: 'na analýzu súborov a prevod zvuku',
		port: 'Port 8096',
		portNote: 'webová aplikácia a API, funguje za reverznou proxy',
		storage: 'Lokálne disky a NFS',
		storageNote: 'ľubovoľný počet koreňov úložiska, len na čítanie alebo zapisovateľných',
		availability: 'Balíky servera zatiaľ nie sú verejné. Ak máš prístup k serveru Kinovna, stačia ti aplikácie vyššie.'
	},
	footer: {
		tagline: 'Vlastný media server pre filmy a seriály.',
		project: 'Projekt',
		releases: 'Vydania',
		plugins: 'Katalóg pluginov',
		sdk: 'SDK pre pluginy',
		github: 'GitHub',
		languages: 'Jazyky',
		posters: 'Filmové plagáty na snímkach sú voľné dielo z Wikimedia Commons.'
	}
};

export default sk;
