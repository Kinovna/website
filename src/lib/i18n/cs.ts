import type { Dictionary } from './en';

const cs: Dictionary = {
	meta: {
		title: 'Kinovna — vlastní media server pro filmy a seriály',
		description:
			'Kinovna je media server, který si provozuješ sám. Drží filmy a seriály se všemi verzemi a stopami a přehrává je beze změny v prohlížeči, na televizi, v telefonu i na počítači.'
	},
	nav: {
		features: 'Funkce',
		apps: 'Aplikace',
		download: 'Stažení',
		server: 'Server',
		github: 'Kinovna na GitHubu',
		menu: 'Otevřít menu',
		close: 'Zavřít menu',
		language: 'Jazyk'
	},
	hero: {
		title: 'Vlastní media server pro filmy a seriály.',
		lede: 'Kinovna udržuje pořádek ve filmech na tvých discích, přečte každý soubor až po poslední zvukovou stopu a přehraje ho tak, jak je — v prohlížeči, na televizi, v telefonu. Bez překódování a bez cloudového účtu.',
		cta: 'Stáhnout aplikace',
		secondary: 'Jak běží server',
		version: 'Verze {version}',
		released: 'vydáno {date}',
		notes: 'Co je nového',
		shotLabel: 'Knihovna filmů v Kinovně'
	},
	shot: {
		address: 'kinovna.home',
		home: 'Domů',
		library: 'Knihovna',
		movies: 'Filmy',
		series: 'Seriály',
		lists: 'Seznamy',
		admin: 'Administrace',
		dashboard: 'Přehled',
		storage: 'Úložiště',
		users: 'Uživatelé',
		plugins: 'Pluginy',
		all: 'Vše',
		search: 'Hledat filmy',
		genre: 'Žánr',
		resolution: 'Rozlišení',
		audio: 'Jazyk zvuku',
		any: 'Libovolný',
		addTitle: 'Přidat titul',
		watched: 'Zhlédnuto',
		czAudio: 'CZ zvuk',
		czSubs: 'CZ titulky'
	},
	features: {
		title: 'Co Kinovna umí',
		library: {
			title: 'Tituly s verzemi, verze se stopami.',
			body: 'Jeden film můžeš mít na discích několikrát — 4K remux na NASu, 1080p kopii pro notebook. Kinovna je drží jako verze jednoho titulu, každou s vlastními zvukovými stopami a titulky, a každá aplikace si vybere verzi, kterou její obrazovka přehraje.',
			meta: 'Metadata z TMDB · ČSFD a IMDb pro to, co TMDB nezná · vlastní tituly'
		},
		adding: {
			title: 'Co do knihovny patří, rozhoduješ ty.',
			body: 'Titul přidáš ručně z TMDB a připojíš k němu soubory z disku nebo přímý HTTP odkaz. Skenování a sledování složek použiješ, když chceš: jednoznačné soubory — další díl, další verze — se přidají samy, ostatní počkají v Nalezených souborech s návrhem.',
			meta: 'Ruční přidávání · skenování složek · sledování změn · Nalezené soubory'
		},
		playback: {
			title: 'Přehraje se tak, jak je.',
			body: 'Kinovna pustí soubor přímo, kdykoli ho zařízení umí dekódovat. Když nesedí jen kontejner, přebalí ho; když nesedí jen zvuk, převede jenom zvuk. Obraz se nikdy nepřekóduje a pokračuješ tam, kde jsi skončil, na kterémkoli zařízení.',
			meta: 'Přímé přehrávání · přebalení · převod jen zvuku · HLS'
		},
		household: {
			title: 'Jeden server pro celou domácnost.',
			body: 'Profily s vlastní historií a seznamy, oprávnění podle rolí, věkové limity u titulů. Televize se přihlásí krátkým kódem z obrazovky — nikdo nepíše heslo ovladačem.',
			meta: 'Profily · role · věkové limity · párování televize kódem'
		},
		admin: {
			title: 'Nastavení v prohlížeči, rozšíření pluginy.',
			body: 'Kořeny úložiště, vyloučené složky, naplánované úlohy i pravidla streamu nastavíš v administraci; konfigurační soubor drží jen to, co server potřebuje ke startu. Pluginy běží jako samostatné procesy s deklarovanými oprávněními a instalují se z oficiálního katalogu.',
			meta: 'Administrace · naplánované úlohy · katalog pluginů s aktualizacemi'
		}
	},
	excerpt: {
		versions: 'Verze',
		play: 'Přehrát',
		defaultVersion: 'Výchozí',
		foundFiles: 'Nalezené soubory',
		suggested: 'Navržený titul',
		match: 'shoda {percent}',
		addVersion: 'Přidat jako verzi',
		otherTitle: 'Jiný titul',
		autoAdded: 'Přidáno automaticky',
		autoReason: 'Druhá verze existujícího titulu',
		playbackInfo: 'Informace o přehrávání',
		method: 'Způsob',
		remux: 'Přebalení',
		container: 'Kontejner',
		video: 'Obraz',
		audio: 'Zvuk',
		subtitles: 'Titulky',
		copied: 'beze změny',
		converted: 'převedeno',
		resume: 'Pokračovat na televizi v obýváku',
		tvTitle: 'Přihlášení k {server}',
		tvStep: 'V telefonu otevři {url} a zadej kód',
		tvValid: 'Kód platí {minutes} min',
		whoWatches: 'Kdo se dívá?',
		kids: 'Děti',
		pluginsTitle: 'Pluginy',
		installed: 'Nainstalováno',
		update: 'Aktualizovat na {version}',
		catWatch: 'Synchronizace sledování',
		catMetadata: 'Metadata',
		catImport: 'Import knihovny',
		catFiles: 'Soubory'
	},
	apps: {
		title: 'Aplikace pro každou obrazovku',
		lead: 'Nativní aplikace pro počítače, telefony a televize a webová aplikace zabudovaná v serveru. Všechny pracují se stejnou knihovnou.',
		desktop: 'Počítač',
		mobile: 'Telefon a tablet',
		tv: 'Televize',
		browser: 'Prohlížeč',
		windows: 'Windows 10 a 11, 64bit',
		macos: 'Apple Silicon, M1 a novější',
		linux: 'AppImage nebo .deb',
		android: 'Telefony a tablety',
		ios: 'iPhone a iPad',
		androidtv: 'Android TV a Google TV',
		appletv: 'Apple TV s tvOS',
		webos: 'Televize LG',
		tizen: 'Televize Samsung',
		web: 'Součást serveru, nic se neinstaluje'
	},
	download: {
		title: 'Stažení',
		lead: 'Verze {version}, vydaná {date}. Instalační balíčky jsou na GitHubu.',
		notes: 'Poznámky k vydání',
		all: 'Všechna vydání',
		platform: 'Platforma',
		file: 'Soubor',
		size: 'Velikost',
		get: 'Stáhnout',
		copy: 'Kopírovat',
		copied: 'Zkopírováno',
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
			windows: 'Instalátor s automatickými aktualizacemi.',
			macos: 'Aplikace zatím nemá notarizaci od Applu. Po instalaci jednou spusť v Terminálu:',
			linux: 'Potřebuje mpv z balíčků tvé distribuce.',
			linuxDeb: 'Nainstaluje se i s mpv:',
			android: 'Až se Android zeptá, povol instalaci aplikací z tohoto zdroje.',
			androidtv: 'Nainstaluj přes aplikaci Downloader nebo přes ADB:',
			ios: 'Nepodepsané sestavení — nainstaluj ho přes AltStore nebo Sideloadly se svým Apple ID.',
			appletv: 'Nepodepsané sestavení — nainstaluj ho přes Sideloadly nebo Xcode.',
			webos: 'Instalace do televize ve vývojářském režimu:',
			tizen: 'Podepsané certifikátem Samsungu; nainstaluje se jen na televize zapsané v certifikátu, přes Tizen Studio:'
		}
	},
	server: {
		title: 'Server',
		lead: 'Aplikace se připojují k serveru Kinovna, který běží u tebe doma. Knihovnu, API i webovou aplikaci obsluhuje jeden proces.',
		os: 'Linux se systemd',
		osNote: 'pro Rocky Linux 9 a RHEL 9 jsou instalační skripty',
		db: 'MariaDB 10.5 nebo novější',
		dbNote: 'migrace proběhnou při každém startu',
		media: 'ffmpeg 7 a MediaInfo',
		mediaNote: 'pro analýzu souborů a převod zvuku',
		port: 'Port 8096',
		portNote: 'webová aplikace a API, funguje za reverzní proxy',
		storage: 'Lokální disky a NFS',
		storageNote: 'libovolný počet kořenů úložiště, jen pro čtení nebo zapisovatelných',
		availability: 'Balíčky serveru zatím nejsou veřejné. Pokud máš přístup k serveru Kinovna, stačí ti aplikace výše.'
	},
	footer: {
		tagline: 'Vlastní media server pro filmy a seriály.',
		project: 'Projekt',
		releases: 'Vydání',
		plugins: 'Katalog pluginů',
		sdk: 'SDK pro pluginy',
		github: 'GitHub',
		languages: 'Jazyky',
		posters: 'Filmové plakáty na snímcích jsou volné dílo z Wikimedia Commons.'
	}
};

export default cs;
